# Database

Reference and changelog for the Froebel website's databases. **Read this before changing anything in Supabase**, and update it (state + changelog) in the same PR as any database change.

> AI assistants: treat this file as the source of truth for the database's intended state. If what you observe in Supabase differs from it, report the difference instead of silently "fixing" either side.

Last verified against both projects: **2026-11-29** (both projects identical).

---

## 1. Projects

| Supabase project      | Ref                    | Region      | Used by                                                       |
| --------------------- | ---------------------- | ----------- | ------------------------------------------------------------- |
| `froebel-payload`     | `lbhtglcqvirwnlmozmqb` | `eu-west-1` | **Production.** Vercel Production (`main`) only.              |
| `froebel-payload-dev` | `fosivtrpranazxqdvonh` | `eu-west-1` | Development and staging: local `.env`, Vercel Preview builds. |

Both run Postgres 17. Connection details and where to find each credential: `frontend/.env.example`.

**The two projects must have the same structure.** Data differs (dev data is disposable); schema, policies and grants must not.

## 2. Ground rules

1. **Two schemas, two owners.**
   - `public` belongs to **Payload**. Change it only through Payload collections + migrations (`frontend/src/migrations/`). Never create or edit tables there by hand: `npm run dev` would try to drop anything Payload doesn't know.
   - `froebel_booking` belongs to **the booking system**. Change it only through SQL migrations (section 7). Payload never touches it.
2. **Every change goes to dev first**, is tested, then goes to production with the same SQL.
3. **Nothing in `public` is reachable through the Data API**, and every table in `froebel_booking` has Row Level Security enabled with explicit grants. New tables get no access by default (section 5).
4. **Personal data never reaches visitors.** Visitors only read `froebel_booking.unavailable_slots`.

## 3. Schema `public` (Payload CMS)

Managed by Payload (`frontend/src/payload.config.ts`, collections in `frontend/src/collections/`). Reached by the app through the Postgres pooler (`DATABASE_URL`), as role `postgres`. Not exposed through the Data API.

| Table                                                                                        | What it is                                                     |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `users`, `users_sessions`                                                                    | Admin panel accounts (`Users` collection)                      |
| `media`                                                                                      | Uploaded files (`Media` collection)                            |
| `general_info`, `general_info_locales`, `general_info_levels`, `general_info_levels_locales` | School facts, one row (`Generale` global, slug `general-info`) |
| `payload_preferences`, `payload_preferences_rels`                                            | Admin UI preferences                                           |
| `payload_locked_documents`, `payload_locked_documents_rels`                                  | Edit locks in the admin panel                                  |
| `payload_kv`                                                                                 | Payload key-value store                                        |
| `payload_migrations`                                                                         | Which Payload migrations ran (see below)                       |

Payload migration state:

- **Production:** `20261127_192050_initial` (batch 1). Migrations run automatically on every Production deploy (`frontend/vercel.json` → `build:vercel`).
- **Dev:** a single `dev` row (batch -1): the schema is kept in sync by `npm run dev` ("push" mode), not by migrations. This is expected; never run `payload migrate` against dev.

Exact columns: `frontend/src/payload-types.ts` (generated) or the migration files.

## 4. Schema `froebel_booking` (appointment system)

Read and written through the Supabase Data API (supabase-js) with the publishable key (role `anon`) or a logged-in Supabase Auth user (role `authenticated`).

### Enum `"APPOINTMENT_STATUS"`

`CONFIRMED`, `DENIED`, `PENDING` (in this order). New appointments default to `PENDING`. **`DENIED` frees the slot**; `PENDING` and `CONFIRMED` occupy it.

### Table `appointments`

A booking request from a parent.

| Column             | Type                   | Null | Default     | Notes                                              |
| ------------------ | ---------------------- | ---- | ----------- | -------------------------------------------------- |
| `id`               | `bigint` identity      | no   | generated   | Primary key                                        |
| `created_at`       | `timestamptz`          | no   | `now()`     |                                                    |
| `status`           | `"APPOINTMENT_STATUS"` | no   | `'PENDING'` | Visitors can only create `PENDING`                 |
| `age`              | `integer`              | no   |             | Child's age                                        |
| `parent_firstname` | `text`                 | no   |             | Personal data                                      |
| `parent_lastname`  | `text`                 | no   |             | Personal data                                      |
| `parent_email`     | `text`                 | no   |             | Personal data                                      |
| `parent_phone`     | `text`                 | no   |             | Personal data                                      |
| `date`             | `text`                 | no   |             | Stored as text: use `YYYY-MM-DD` everywhere        |
| `time`             | `text`                 | yes  |             | Stored as text: use `HH:MM`. NULL = whole day (\*) |
| `notes`            | `text`                 | yes  |             | Optional notes. Personal data, staff only          |

(\*) An appointment without a time shows as a whole-day block in `unavailable_slots`.

### Table `unavailable_appointment_days`

Days staff have blocked.

| Column       | Type              | Null | Default   | Notes        |
| ------------ | ----------------- | ---- | --------- | ------------ |
| `id`         | `bigint` identity | no   | generated | Primary key  |
| `created_at` | `timestamptz`     | no   | `now()`   |              |
| `date`       | `text`            | no   |           | `YYYY-MM-DD` |

A day **with no rows** in `unavailable_appointment_times` = closed all day. A day **with** times = only those times are blocked.

### Table `unavailable_appointment_times`

Specific blocked times within a blocked day.

| Column       | Type              | Null | Default   | Notes                                                                      |
| ------------ | ----------------- | ---- | --------- | -------------------------------------------------------------------------- |
| `id`         | `bigint` identity | no   | generated | Primary key                                                                |
| `created_at` | `timestamptz`     | no   | `now()`   |                                                                            |
| `date_id`    | `bigint`          | yes  |           | → `unavailable_appointment_days.id`, `ON UPDATE CASCADE ON DELETE CASCADE` |
| `time`       | `text`            | no   |           | `HH:MM`                                                                    |
| `reason`     | `text`            | yes  |           | Staff-only note, never shown to visitors                                   |

Rows with `date_id` NULL are ignored by `unavailable_slots`.

### Table `config_params`

Booking settings used to build the public date picker. Meant to hold a single row (not enforced).

| Column                         | Type              | Null | Default   | Notes                                  |
| ------------------------------ | ----------------- | ---- | --------- | -------------------------------------- |
| `id`                           | `bigint` identity | no   | generated | Primary key                            |
| `created_at`                   | `timestamptz`     | no   | `now()`   |                                        |
| `day_start_time`               | `text`            | no   |           | `HH:MM`, first bookable time           |
| `day_end_time`                 | `text`            | no   |           | `HH:MM`, end of the working day        |
| `lunch_start_time`             | `text`            | yes  |           | `HH:MM`, NULL = no lunch break         |
| `lunch_end_time`               | `text`            | yes  |           | `HH:MM`                                |
| `available_work_days`          | `text[]`          | no   |           | Days of the week bookings are accepted |
| `appointment_minutes_duration` | `integer`         | no   |           | Length of one appointment, in minutes  |

Readable by visitors: never put personal or staff-only data here.

### View `unavailable_slots` (public availability)

Columns: `date text`, `time text` (NULL = whole day unavailable). The union, without duplicates, of:

1. `appointments` whose status is not `DENIED` → `(date, time)`
2. `unavailable_appointment_times` joined to their day → `(day.date, time)`
3. `unavailable_appointment_days` with no times → `(date, NULL)`

Visitors can't tell a booking from a staff block, and see no personal data or reasons. The view runs with its owner's (`postgres`) rights so it can read past RLS. **Supabase's security advisor reports it as "Security Definer View" (level ERROR): this is intentional, don't "fix" it** without replacing it with an equivalent mechanism.

## 5. Access rules

Roles: `anon` = website visitor (publishable key), `authenticated` = any logged-in **Supabase Auth** user (meant to be staff), `service_role` = server-side secret key (bypasses RLS, never sent to the browser).

| Object                                          | `anon`                 | `authenticated`                | `service_role` |
| ----------------------------------------------- | ---------------------- | ------------------------------ | -------------- |
| `froebel_booking.appointments`                  | insert, `PENDING` only | select, insert, update, delete | all            |
| `froebel_booking.unavailable_appointment_days`  | none                   | select, insert, update, delete | all            |
| `froebel_booking.unavailable_appointment_times` | none                   | select, insert, update, delete | all            |
| `froebel_booking.config_params`                 | select                 | select, insert, update, delete | all            |
| `froebel_booking.unavailable_slots` (view)      | select                 | select                         | all            |
| All tables in `public` (Payload)                | none                   | none                           | all            |

Enforced by both table grants and RLS policies (RLS enabled on every `froebel_booking` table):

| Table                           | Policy                        | Command | Roles                   | Rule                 |
| ------------------------------- | ----------------------------- | ------- | ----------------------- | -------------------- |
| `appointments`                  | `appointments_insert_public`  | INSERT  | `anon`                  | `status = 'PENDING'` |
| `appointments`                  | `appointments_insert_staff`   | INSERT  | `authenticated`         | always               |
| `appointments`                  | `appointments_select_staff`   | SELECT  | `authenticated`         | always               |
| `appointments`                  | `appointments_update_staff`   | UPDATE  | `authenticated`         | always               |
| `appointments`                  | `appointments_delete_staff`   | DELETE  | `authenticated`         | always               |
| `unavailable_appointment_days`  | `unavailable_days_all_staff`  | ALL     | `authenticated`         | always               |
| `unavailable_appointment_times` | `unavailable_times_all_staff` | ALL     | `authenticated`         | always               |
| `config_params`                 | `config_params_select_public` | SELECT  | `anon`, `authenticated` | always               |
| `config_params`                 | `config_params_insert_staff`  | INSERT  | `authenticated`         | always               |
| `config_params`                 | `config_params_update_staff`  | UPDATE  | `authenticated`         | always               |
| `config_params`                 | `config_params_delete_staff`  | DELETE  | `authenticated`         | always               |

Default privileges (objects created later by `postgres`): in both `public` and `froebel_booking`, new tables/sequences get **no** access for `anon`/`authenticated` and full access for `service_role`; new functions in `public` aren't executable by `anon`/`authenticated`. So **every new `froebel_booking` table needs explicit grants + `enable row level security` + policies** in its migration.

Usage in code:

```ts
// visitors: availability
supabase.schema("froebel_booking").from("unavailable_slots").select("date, time");

// visitors: booking settings for the date picker
supabase.schema("froebel_booking").from("config_params").select("*").limit(1).maybeSingle();

// visitors: booking request. Don't chain .select(): anon can't read rows back,
// so supabase-js would report a successful insert as an error.
supabase.schema("froebel_booking").from("appointments").insert({ ... });
```

## 6. Platform settings (outside SQL)

These live in the Supabase dashboard and can't be read or set through SQL migrations. Keep both projects the same and update this table when you change them.

| Setting                                     | Intended value                            | Status                                                                                |
| ------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------- |
| Data API → Exposed schemas                  | `froebel_booking` only (not `public`)     | Set on dev 2026-11-29 (not readable via SQL); **check production**                    |
| Authentication → Allow new users to sign up | **Off** (staff accounts created manually) | **Check on both.** Critical: every Supabase Auth user can log into Payload (`/admin`) |
| Storage bucket `media`                      | Exists, public                            | Verified on both (2026-11-29)                                                         |
| Storage → S3 access keys                    | One pair per environment                  | Production keys must not be in local files                                            |

## 7. How to change the database

**Payload (`public`):** edit collections → `npm run dev` (applies to dev) → `npm run generate:types` → `npm run migrate:create` → commit. Production gets it on deploy. Details: `frontend/README.md` § 5.

**Booking system (`froebel_booking`) or grants:**

1. Write the change as SQL in `docs/sql/YYYYMMDD_short_name.sql`. Make it re-runnable where possible (`if not exists`, `create or replace`, drop-then-create policies).
2. Apply it to **froebel-payload-dev** (Supabase SQL Editor, or `apply_migration` via the Supabase MCP with the same name so it shows in the project's migration history).
3. Test it from the app against dev.
4. Apply the **same file** to **froebel-payload**.
5. Update sections 4–6 of this file and add a changelog entry below, in the same PR.
6. If tables, views, columns or enums changed, update `frontend/src/types/supabase/supabase.yml` and run `npm run types:supabase` (see [frontend.md § 8](frontend.md#8-generated-files-dont-edit)).

Never change one project by hand in the dashboard without doing the same to the other and recording it here.

## 8. Known gaps / to do

- **No double-booking protection in the database.** A visitor can insert an appointment for a slot already in `unavailable_slots`; only the app's own check stops it. Candidate fix: a check in `appointments_insert_public`, or a trigger.
- `date` / `time` are `text`, not `date` / `time`: formats aren't enforced, and sorting/comparison depends on everyone using `YYYY-MM-DD` / `HH:MM`.
- Staff auth: Supabase Auth is the only login (`/froebel-admin/login`). Payload users (`public.users`) are linked to Supabase Auth users **by email** and created automatically on first visit to `/admin` (see `frontend/src/lib/supabase/payload-strategy.ts`, [frontend.md § 4](frontend.md#4-routes)). Changing a staff member's email in Supabase means changing it in Payload too. Payload's `hash`/`salt` columns are kept but no longer used. No roles yet: any Supabase Auth user is staff.
- `unavailable_appointment_times.date_id` is nullable, but rows without a day have no meaning yet (ignored by the view).
- Payload's admin has no email adapter yet (password-reset emails only go to the server log).

## 9. Changelog

Newest first. One entry per change, applied to both projects unless stated.

### 2026-12-04: Payload global `general-info`

Payload migration `20261204_152123_general_info` (production: on the next Production deploy; dev: `npm run dev` push).

- New global `general-info` ("Info generali", tables `general_info*`): name, full and legal name (group `identity`), description (max 160 characters, enforced by Payload, not by the column), school levels, address, opening hours, school codes, social links. Publicly readable. Replaces `frontend/src/config/site.ts`.
- `contatti._order` (the collection is now `orderable`).
- Replaces the unreleased migration `20261204_150523`, which had a `name_url` column and a misspelled `opnening_hours`.

### 2026-12-02: `appointments_notes`

SQL: [`docs/sql/20261202_appointments_notes.sql`](sql/20261202_appointments_notes.sql). Supabase migration `appointments_notes` (dev version `20261202094551`; production applied 2026-12-02 through the SQL Editor, so it has no entry in its migration history).

- New nullable column `appointments.notes text`: optional notes on an appointment. Covered by the existing table-level grants: visitors can set it when creating a request, only staff read it.

### 2026-12-01: `config_params_rls`

SQL: [`docs/sql/20261201_config_params_rls.sql`](sql/20261201_config_params_rls.sql). Supabase migration `config_params_rls` (dev version `20261201140706`, production `20261201140832`).

- Table `config_params` (created by hand on dev; created by this SQL on production): booking settings for the date picker.
- Enabled RLS with explicit grants: visitors (`anon`) read only; staff (`authenticated`) read, insert, update, delete.

### 2026-11-30: Payload login through Supabase Auth (no schema change)

- No SQL, no Payload migration: `Users` keeps its auth columns (`disableLocalStrategy.enableFields`).
- Payload admin access now comes from the Supabase Auth session; `public.users` rows are matched by email and created on first login. Staff accounts are managed in Supabase → Authentication → Users (both projects). Each existing Payload admin needs a Supabase Auth user with the same email.

### 2026-11-29: `froebel_booking_baseline`

SQL: [`docs/sql/20261129_froebel_booking_baseline.sql`](sql/20261129_froebel_booking_baseline.sql). Supabase migration `froebel_booking_baseline` (dev version `20261129150429`, production `20261129150455`).

- Created schema `froebel_booking` on production (dev already had the tables, created by hand): enum `"APPOINTMENT_STATUS"`, tables `appointments`, `unavailable_appointment_days`, `unavailable_appointment_times`.
- Added view `unavailable_slots` merging bookings and staff blocks (`DENIED` frees a slot).
- Granted `USAGE` on `froebel_booking` to the API roles: on dev it was missing, so the Data API couldn't reach the booking tables at all.
- Replaced dev's mixed policies with the final set (section 5): visitors can no longer read the three tables directly, only the view; visitors can only create `PENDING` appointments.
- Payload tables: removed every remaining `anon`/`authenticated` privilege (production still had `TRUNCATE`/`REFERENCES`/`TRIGGER`), restored `service_role`, and set default privileges so future tables stay private.

### 2026-11-27: projects created

- `froebel-payload` (production) and `froebel-payload-dev` created in `eu-west-1`; Storage bucket `media` (public) in both.
- Production schema reset and rebuilt by Payload migration `20261127_192050_initial`; dev built by `npm run dev` (push mode).
