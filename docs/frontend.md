# Frontend

Reference for the Froebel website's frontend (`frontend/`): stack, structure, conventions and how to change things. **Read this before writing frontend code**, and update it (and its changelog) in the same PR as any change to the structure, conventions or tooling described here.

> AI assistants: treat this file as the source of truth for the frontend's intended structure and conventions. If what you observe in the code differs from it, report the difference instead of silently "fixing" either side. Setup steps for humans are in [`frontend/README.md`](../frontend/README.md); the database is in [`database.md`](database.md).

Last verified against the code: **2026-11-30**.

---

## 1. Stack

| Layer      | What                                                                      | Version (see `package.json`) |
| ---------- | ------------------------------------------------------------------------- | ---------------------------- |
| Framework  | Next.js, App Router, React Compiler                                       | `next` 16.4.6                |
| UI runtime | React                                                                     | 19.3.1                       |
| Language   | TypeScript, `strict`                                                      | 5                            |
| UI library | Mantine (`core`, `dates`, `carousel`, `modals`, `notifications`, `hooks`) | 9.8                          |
| CMS        | Payload (Postgres adapter, Lexical editor, S3 storage)                    | 3.94                         |
| Icons      | `lucide-react`                                                            | 1.x                          |
| Dates      | `dayjs` (via `@mantine/dates`)                                            | 1.11                         |
| Font       | Nunito Variable, self-hosted (`@fontsource-variable/nunito`)              |                              |
| Hosting    | Vercel (`frontend/vercel.json`)                                           |                              |

Runtime: Node **≥ 26.13.1**, **npm only** (`package-lock.json`, CI runs `npm ci`). `package.json` must keep `"type": "module"` (see README § Troubleshooting).

**This is Next.js 16, not the version in your training data.** Before using any Next.js API, read the matching guide in `frontend/node_modules/next/dist/docs/` and heed deprecations. Enabled in `next.config.ts`: `cacheComponents`, `partialPrefetching`, `reactCompiler`.

## 2. Ground rules

1. **The public site is in Italian first, translated into English and Spanish.** Routes and metadata are Italian; page copy goes through the i18n system (section 6, "Translations"), with Italian as the reference language. The staff area is Italian only and doesn't use i18n. English placeholder text exists only in the dev-only demo (section 4).
2. **Mantine first.** Build UI from Mantine components and theme tokens (`src/theme.ts`); don't add another UI/CSS framework (no Tailwind, no styled-components). Custom styling goes in CSS modules (`*.module.css`) next to the component.
3. **Site facts live in one place:** the Payload global `general-info` (name, address, school codes, social links, hours), read with `getGeneralInfo()` from `src/data/general-info.ts`; phones and emails are the `contatti` collection. Never hard-code them in components.
4. **Content editable by the school goes in Payload**, not in code (section 6). Code holds layout and structure only.
5. **Generated files are not edited by hand** (section 8).
6. **Accessibility matters** (this is a school site, with a public accessibility statement): keep the theme's AA contrast, give images meaningful `alt` (decorative → `alt=""`), use real headings in order, keep `focusRing: "auto"`.
7. **Secrets never reach the browser.** Only `NEXT_PUBLIC_*` variables may be read in client components; anything else stays server-side.

## 3. Folder layout

```
frontend/
├── src/
│   ├── app/
│   │   ├── (froebel)/            # Public site (root layout, lang="it")
│   │   │   ├── layout.tsx        # <html>, fonts, Mantine CSS, Providers, metadata from the `general-info` global
│   │   │   ├── home/  contatti/  dove-siamo/  struttura/  lavora-con-noi/
│   │   │   ├── didattica/{nido,infanzia,primaria}/
│   │   │   └── extra/{gite,pn,pnrr,pon}/
│   │   ├── (payload)/            # Payload admin (/admin) and API (/api, /api/graphql…) — generated
│   │   ├── mantine/              # Dev-only demo: /mantine, /mantine/kitchensink (404 in production)
│   │   └── my-route/route.ts     # Payload's sample custom route (placeholder, see section 9)
│   ├── components/
│   │   ├── Providers.tsx         # MantineProvider + DatesProvider(it) + Notifications + ModalsProvider
│   │   └── mantine/              # Demo components: SiteHeader, SiteFooter, Landing, NewsCard, PhotoCarousel, Kitchensink
│   ├── collections/              # Payload collections (Users, Media)
│   ├── demo/content.ts           # Placeholder data for the demo pages
│   ├── lib/supabase-env.ts       # Reads DB / Storage env vars for Payload; supabaseAuthConfig()
│   ├── lib/supabase/client.ts    # createClient(): supabase-js for Client Components
│   ├── lib/supabase/server.ts    # createServerClient(): supabase-js for server code (cookies)
│   ├── lib/supabase/payload-strategy.ts # Payload auth strategy: trusts the Supabase session
│   ├── lib/staff-routes.ts       # Staff-area paths + safeNextPath() (post-login redirect)
│   ├── lib/booking/slots.ts      # buildDaySlots(): appointment start times from config_params
│   ├── i18n/                     # Public-site translations: translations/*.yml → generated/*.json (section 6)
│   ├── data/admin/auth.ts        # loginStaff() Server Action (Supabase Auth)
│   ├── proxy.ts                  # Session refresh + gate for /froebel-admin, /admin, /api
│   ├── types/supabase/supabase.yml # Supabase types, source of truth (section 8)
│   ├── types/supabase/database.generated.ts # Supabase types (generated from supabase.yml)
│   ├── migrations/               # Payload migrations (generated)
│   ├── payload.config.ts         # Payload configuration
│   ├── payload-types.ts          # Payload types (generated)
│   └── theme.ts                  # Mantine theme
├── public/                       # Static assets (public/demo/* = demo images)
├── next.config.ts  postcss.config.mjs  eslint.config.mjs  .prettierrc.json  vercel.json
└── .env.example                  # Every env var, explained
```

There is **no top-level `src/app/layout.tsx`**: each route group has its own root layout (`(froebel)`, `(payload)`, `mantine`), each rendering its own `<html>`. A new top-level area needs its own layout or must live inside an existing group.

Import alias: `@/*` → `src/*`; `@payload-config` → `src/payload.config.ts`.

## 4. Routes

### Public site — `src/app/(froebel)/`

| URL                   | Page                                                          | Status |
| --------------------- | ------------------------------------------------------------- | ------ |
| `/`                   | redirects to `/home` (307, in `next.config.ts` `redirects()`) | done   |
| `/home`               | Home                                                          | stub   |
| `/didattica/nido`     | Asilo nido                                                    | stub   |
| `/didattica/infanzia` | Scuola dell'infanzia                                          | stub   |
| `/didattica/primaria` | Scuola primaria                                               | stub   |
| `/struttura`          | The building and facilities                                   | stub   |
| `/extra/gite`         | School trips                                                  | stub   |
| `/extra/pn`           | PN funding projects                                           | stub   |
| `/extra/pnrr`         | PNRR funding projects                                         | stub   |
| `/extra/pon`          | PON funding projects                                          | stub   |
| `/dove-siamo`         | Where we are (map, directions)                                | stub   |
| `/contatti`           | Contacts                                                      | stub   |
| `/lavora-con-noi`     | Work with us                                                  | stub   |

"Stub" = the page only renders its name. Route segments are **Italian, lowercase, kebab-case**. Each page should export `metadata` with an Italian `title` (the layout's template appends `| Istituto Froebel`).

The public layout has **no header/footer yet**; the demo `SiteHeader`/`SiteFooter` are the visual reference.

### Payload — `src/app/(payload)/`

`/admin` (admin panel, Italian by default, English selectable), `/api/*` (REST), `/api/graphql`, `/api/graphql-playground`. All generated by Payload: don't edit.

### Staff area — `src/app/(app)/(admin)/froebel-admin/`

| URL                     | What                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| `/froebel-admin/login`  | **The only login** (Supabase Auth, `loginStaff()`); honours `?next=` (staff/admin paths only) |
| `/froebel-admin`        | Staff dashboard: logged-in email, "Apri il CMS" (→ `/admin`), "Esci"                          |
| `/froebel-admin/logout` | Handled entirely in `proxy.ts`: signs out of Supabase, redirects to the login                 |

All `noindex`. **Single sign-on:** one Supabase Auth session opens both the dashboard and Payload.

- `src/proxy.ts` (matcher `/froebel-admin/:path*`, `/admin/:path*`, `/api/:path*`) refreshes the Supabase session cookies on every request and forwards them to the page/Payload. Logged-out visits to `/froebel-admin/*` or `/admin/*` go to `/froebel-admin/login?next=…`; `/api/*` is never redirected (public reads go through it). Payload's `/admin/logout` and `/admin/logout-inactivity` are handled like `/froebel-admin/logout` (prefetch requests are ignored, so a prefetched link can't log anyone out). Payload's own `/admin/login`, `/create-first-user`, `/forgot`, `/reset`, `/verify` redirect to `/froebel-admin?cms=no-access`.
- `Users` has `disableLocalStrategy: { enableFields: true }` (no Payload passwords, **same DB schema**) and `strategies: [supabaseStrategy]`. The strategy verifies the Supabase token (`getClaims()`) and returns the Payload user **with the same email**; if there is none it creates one (`AUTO_CREATE_PAYLOAD_USERS` in `payload-strategy.ts`).
- The proxy is only a first gate: pages re-check the session themselves (`getClaims()` inside `<Suspense>`), and Payload re-checks it through the strategy.
- Links to `/admin` and to the logout URL are plain `<a>` (not `next/link`): `/admin` is another root layout, and the logout URL must not be prefetched.

### Dev-only demo — `src/app/mantine/`

`/mantine` (landing mockup) and `/mantine/kitchensink` (component gallery). The layout calls `notFound()` when `NODE_ENV === "production"` and sets `robots: noindex`. Uses English placeholder data from `src/demo/content.ts`. It is the **visual reference** for the real site: when building a real page, move/adapt the component out of `components/mantine/` (and off `demo/content.ts`) rather than importing demo code from the public site.

## 5. Styling and theme

Defined in `src/theme.ts`, applied by `Providers.tsx` (`forceColorScheme="light"`: **light mode only**).

- **Primary colour:** custom `cyan`, primary shade **7** (`#0b7285`, 5.6:1 with white). Shades 6–9 were darkened for WCAG AA; don't swap back to Mantine's stock cyan.
- `autoContrast: true` (black/white text picked automatically on filled components).
- Default gradient `cyan.7 → teal.5`.
- **Typography:** Nunito Variable for body and headings; headings weight 800 (h1 900), `textWrap: balance`.
- **Radius:** default `md`; `Button`/`Badge` `xl` (pill), `Card`/`Paper` `lg`. `Container` default size `lg`.
- **Section colour coding** (`theme.other.sectionColors`, type `SectionKey`): kindergarten → `orange`, middle school → `grape`, events → `pink`, notices → `cyan`. Use these for badges, card borders and news categories instead of picking colours ad hoc.
- `theme.other.decorationColors`: `yellow.3`, `pink.3`, `cyan.4` (hero shapes).
- Use CSS variables (`var(--mantine-primary-color-filled)`, `var(--mantine-color-orange-5)`…) rather than hex values.
- PostCSS: `postcss-preset-mantine` + `$mantine-breakpoint-{xs,sm,md,lg,xl}` variables (36/48/62/75/88 em) for CSS modules.
- Mantine stylesheets are imported in the route group's layout (`@mantine/core/styles.css` first, then `carousel`, `dates`, `notifications`). Adding a Mantine package with its own CSS → add its import there.

Dates: `DatesProvider` locale is `it`. Format dates for visitors in Italian (`it-IT`). The demo's `formatDate` uses `en-GB` and is demo-only.

## 6. Data and content

| Kind of data                            | Where it lives                                                                                                    | How the frontend gets it                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| School facts (address, codes, hours…)   | Payload global `general-info` (/admin → Anagrafica → Info generali)                                               | `getGeneralInfo()` from `@/data/general-info` (cached, refreshed when saved in /admin)     |
| Editable content (pages, news, images…) | Payload, schema `public` ([database.md § 3](database.md#3-schema-public-payload-cms))                             | Payload Local API in Server Components: `getPayload({ config })` from `@payload-config`    |
| Uploaded files                          | Supabase Storage bucket `media` (public)                                                                          | `media.url` from Payload; `next/image` is allowed for the Supabase host (`next.config.ts`) |
| Booking availability / requests         | Supabase, schema `froebel_booking` ([database.md § 4–5](database.md#4-schema-froebel_booking-appointment-system)) | supabase-js with the publishable key: `@/lib/supabase/client` or `@/lib/supabase/server`   |

Payload collections today: `users` (admin accounts) and `media` (uploads, required `alt`, publicly readable). There are no content collections yet (pages, news, events, documents). Adding one is a **database change**: follow [database.md § 7](database.md#7-how-to-change-the-database) (collection → `npm run dev` → `generate:types` → `migrate:create`).

Server vs client:

- Pages and layouts are **Server Components** by default; fetch Payload data there.
- Add `"use client"` only to components that need state, effects, event handlers or client-only Mantine features (carousel, modals, notifications…). Pass data to them as props.
- Mantine components work in Server Components only when they don't need client features; when in doubt, keep the interactive part in a small client component.

### Translations (public site only)

Locales: `it` (default and reference), `en`, `es`, in `src/i18n/config.ts`. Code lives in `src/i18n/`:

| File                        | What                                                                                               |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `translations/<locale>.yml` | **Source of truth**: nested keys → text. Placeholders as `{name}`                                  |
| `generated/<locale>.json`   | Generated by `npm run build:translations` (section 8)                                              |
| `config.ts`                 | `LOCALES`, `DEFAULT_LOCALE`, storage/cookie names, `LOCALE_TAGS` (`it-IT`…), Accept-Language match |
| `messages.ts`               | `TranslationKey` (typed dotted keys from `it.json`), `createTranslator()`, `loadMessages()`        |
| `server.ts`                 | `getLocale()`, `getMessages()`, `getTranslations()`: async, for server code                        |
| `client.tsx`                | `I18nProvider`, `useTranslations()`, `useLocale()` (`{ locale, locales, setLocale }`)              |

```tsx
// Server Component (inside the public layout)
const t = await getTranslations();
<h1>{t("home.title")}</h1>;

// Client Component
const t = useTranslations();
const { locale, setLocale } = useLocale();
t("greeting", { name: "Anna" }); // "Ciao {name}" → "Ciao Anna"
```

How the locale is chosen:

1. The visitor's own choice, saved by `setLocale()` in `localStorage` (`froebel-locale`). `setLocale()` also writes a cookie with the same name and value, because the server can't read `localStorage`; on load, `I18nProvider` makes the cookie match `localStorage` (and deletes it when `localStorage` has no choice).
2. Otherwise the browser's languages: `Accept-Language` on the server, `navigator.languages` in the browser. The first one whose primary subtag is supported wins (`es-AR` → `es`).
3. Otherwise `it`.

`setLocale()` loads the new messages on the client, re-renders the client components at once and calls `router.refresh()` so Server Components render again in the new locale. `I18nProvider` also sets `<html lang>` (the shared root layout renders `lang="it"`).

`src/app/(app)/(froebel)/layout.tsx` reads the locale from the request, so it renders the provider inside `<Suspense>` (`cacheComponents`): public pages are partially prerendered (the shell is empty, the content streams in). `getTranslations()` works only below that boundary. A missing key returns the key itself and logs a warning in development.

There is no language selector yet: build it with `useLocale()`; `t("common.languages.<locale>")` has the names of the languages.

## 7. Environment variables

All documented in `frontend/.env.example`; copy to `frontend/.env` (dev Supabase project only, never production values locally).

| Variable                                                                           | Used by                                                             | Exposed to browser |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------ |
| `PAYLOAD_SECRET`                                                                   | Payload                                                             | no                 |
| `DATABASE_URL`, `DATABASE_PASSWORD`                                                | Payload (`lib/supabase-env.ts`)                                     | no                 |
| `NEXT_PUBLIC_SUPABASE_URL`                                                         | Storage URLs, `next/image` host                                     | yes                |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`                                             | supabase-js clients (`lib/supabase/`)                               | yes                |
| `SUPABASE_STORAGE_BUCKET`                                                          | Payload storage (default `media`)                                   | no                 |
| `SUPABASE_S3_REGION`, `SUPABASE_S3_ACCESS_KEY_ID`, `SUPABASE_S3_SECRET_ACCESS_KEY` | Payload storage (empty locally → uploads go to local disk)          | no                 |
| `SITE_URL` (optional)                                                              | `lib/site-url.ts`: site URL for metadata, overrides the Vercel URLs                                                     | no                 |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`                                                  | `components/dove-siamo/LocationSection.tsx` (`@vis.gl/react-google-maps`); demo key for now, to be replaced in the future | yes                |

A new variable must be added to `.env.example` (with an explanation and where to find it), to Vercel for both Preview and Production, and to this table.

## 8. Generated files (don't edit)

| File / folder                                                      | Regenerate with                                          |
| ------------------------------------------------------------------ | -------------------------------------------------------- |
| `src/payload-types.ts`                                             | `npm run generate:types` (also by `npm run dev`)         |
| `src/types/supabase/database.generated.ts`                         | `npm run types:supabase` (from `supabase.yml`)           |
| `src/i18n/generated/*.json`                                        | `npm run build:translations` (from `translations/*.yml`) |
| `src/app/(payload)/**` (layout, admin, api)                        | Payload; `importMap.js` via `npm run generate:importmap` |
| `src/migrations/**`                                                | `npm run migrate:create`                                 |
| `frontend/AGENTS.md`, block between `BEGIN/END:nextjs-agent-rules` | `next dev` (commit as-is; edit only outside the block)   |
| `.next/`, `next-env.d.ts`, route types                             | `next dev` / `npx next typegen`                          |

These are ignored by ESLint (`eslint.config.mjs`), except `database.generated.ts`, which its generator formats with Prettier and which is linted normally.

### Translations (`translations/*.yml`)

Edit `src/i18n/translations/<locale>.yml`, then run `npm run build:translations`; commit the YAML and the generated JSON together. The script (`scripts/build-translations.ts`) fails, writing nothing, if a locale has a key that `it.yml` doesn't, if a translation uses different `{placeholders}` than the Italian one, or if a value isn't text (quote numbers and booleans). Keys of `it.yml` missing from `en.yml`/`es.yml` are allowed: the script lists them as "not translated yet" (a warning, also in CI) and fills them with the Italian text in the generated JSON, so the site shows Italian until they are translated. Key segments: letters, digits, `_`, `-`. A new key used in code without regenerating is a TypeScript error (`TranslationKey` comes from `it.json`). `npm run build:translations -- --check` fails if the JSON is out of date (runs in CI). `npm run check:translations` (`scripts/check-unused-translations.ts`, runs in CI) fails listing every key of `it.yml` that no string literal in `src/` uses; comments don't count, and a template literal such as ``t(`common.languages.${locale}`)`` uses every key under its prefix. Keys built any other way are marked as used with a comment, one or more `t()` per comment: `// i18n-use-comment t("common.languages.it") t("common.languages.en")` (also `/* … */` and `{/* … */}` in JSX); a key named there that isn't in `it.yml` is an error. Adding a locale: add it to `LOCALES`/`LOCALE_TAGS` in `config.ts`, to `LOCALES` in the script, to `loaders` in `messages.ts`, and a `.yml`.

### Supabase types (`supabase.yml`)

`src/types/supabase/supabase.yml` is the hand-written description of the `froebel_booking` schema; `scripts/generate-supabase-types.ts` turns it into `database.generated.ts`. Keep the YAML in sync with the database: a SQL migration that changes a table updates `supabase.yml` in the same PR ([database.md § 7](database.md#7-how-to-change-the-database)). The key reference is at the top of the YAML.

- **Generated:** `Database` (same shape as `supabase gen types`, passed to both Supabase clients so queries return typed rows); named row types (`Appointment`, `ConfigParams`, `UnavailableSlot`, …) with `<Name>Insert` / `<Name>Update`; enum types (`AppointmentStatus`); format aliases (`IsoDate`, `TimeOfDay`, …, all `string`); `FormatPatterns` (regexes for runtime checks); `Constants` (enum values and their descriptions).
- **Extras over `supabase gen types`:** descriptions, formats and examples become JSDoc (shown on hover); view columns can be declared non-null (Postgres reports every view column as nullable).
- **Import:** `import type { Appointment } from "@/types/supabase/database.generated";`
- **Check:** `npm run types:supabase -- --check` fails if the generated file is out of date (runs in CI). It doesn't compare against the live database: to spot drift, compare with the types the Supabase dashboard (or the Supabase MCP `generate_typescript_types`) generates.

## 9. Conventions

- **Formatting:** Prettier (`.prettierrc.json`: 100 columns, 2 spaces, double quotes, semicolons, trailing commas, LF). ESLint reports any formatting difference as an error (`prettier/prettier`).
- **Lint:** `eslint-config-next` core-web-vitals + TypeScript, plus:
  - `react/jsx-curly-brace-presence`: no braces around plain strings (`prop={"x"}` → `prop="x"`, `<b>{"x"}</b>` → `<b>x</b>`); `npm run lint:fix` fixes it.
  - `i18n/no-untranslated-text` (local plugin `eslint/i18n-plugin.mjs`): on the public site, text in JSX (`<Text>Testo</Text>`, `{"Testo"}`) and in the `alt`, `aria-label`, `description`, `label`, `placeholder`, `title` props must come from `t()`. Text without letters (numbers, `·`, `©`) is allowed. The staff area, Payload and the dev-only demo are excluded (list in `eslint.config.mjs`).
- **Components:** PascalCase file per component, named exports (`export function NewsCard`), props typed inline or with a local `type`. Pages use `export default function Page()`.
- **Layout props:** use Next's generated `LayoutProps<"/route">` / `PageProps<"/route">` types (run `npx next typegen` if missing).
- **Links:** internal links through `next/link` (`<Anchor component={NextLink} href=…>`).
- **Images:** decorative → `alt=""`; content images → descriptive Italian `alt` (Payload's `media.alt`).
- **Icons:** `lucide-react`; mark decorative icons `aria-hidden`.
- **Language:** code, comments and identifiers in English; user-facing text in Italian.

### Checks before pushing (same as CI)

```bash
npm run check                    # every CI check below, then a ✔/✘ summary
npm run check -- --skip-build    # same, without the slow Next.js build
```

`scripts/check-all.ts` runs them all even when one fails, so one run shows everything to fix, and exits with an error if any failed. Keep its list in sync with `ci.yml`. One by one:

```bash
npx next typegen
npm run types:supabase -- --check
npm run build:translations -- --check
npm run check:translations
npm run types:check
npm run lint
npm run format:check
npm run build
```

CI: `.github/workflows/ci.yml`, job "Typecheck & build", runs on pushes to non-`main` branches and PRs into `main`/`staging`. `main` changes only through PRs. Production deploys run `payload migrate` before `next build` (`build:vercel`); Preview deploys don't.

## 10. Known gaps / to do

- All public pages are stubs; no real header, footer or navigation in `(froebel)` yet.
- No Payload content collections (pages, news, events, documents) yet; the demo uses `src/demo/content.ts`.
- Booking system not wired: the Supabase clients exist (`src/lib/supabase/`) but nothing uses them yet. Follow [database.md § 5](database.md#5-access-rules) (read only `unavailable_slots`; insert appointments without `.select()`).- Section 3 and the "Public site" route table still describe `src/app/(froebel)/` at the top level; in the code the public site is `src/app/(app)/(froebel)/` and the staff area `src/app/(app)/(admin)/`, sharing the root layout `src/app/(app)/layout.tsx`. Not yet reconciled.
- The staff dashboard is a placeholder (email, CMS button, logout). No roles: every Supabase Auth user is staff and, with `AUTO_CREATE_PAYLOAD_USERS`, gets CMS access.
- `src/app/my-route/route.ts` is Payload's sample route (`GET /my-route`); remove it or replace it with a real one.
- `src/theme.ts`'s comment and `frontend/README.md` § 9 still describe an old `src/app/layout.tsx` and a `/` → `/mantine` redirect; the actual structure is the route groups in section 3.
- No `sitemap.ts`, `robots.ts`, favicon/OG image set or structured data (school `LocalBusiness`/`School`) yet.
- No privacy policy, cookie notice or accessibility statement pages yet (linked as plain text in the demo footer).
- No tests.

## 11. Changelog

Newest first.

### 2026-12-11: Google Maps API key env var

- Documented `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `frontend/.env.example` and section 7 (used by `components/dove-siamo/LocationSection.tsx` via `@vis.gl/react-google-maps`). Currently uses a temporary Google Maps Demo Key (`developers.google.com/maps/demo-key`) for development/prototyping, to be replaced with a restricted Google Cloud API key in the future.

### 2026-12-04: school facts from the Payload `general-info` global

- Removed `src/config/site.ts`. The root layout's `generateMetadata` now reads the `general-info` global (default locale) through `getGeneralInfo()` (`src/data/general-info.ts`, `use cache`, tag `general-info`); the global's `afterChange` hook calls `revalidateTag`, so edits in /admin show up without a deploy. If the CMS can't be reached or the global is empty, the site renders without site-wide metadata (the build doesn't fail) and retries after a minute.
- The site's own URL (`metadataBase`, JSON-LD `url`) is not content: it comes from `siteURL()` in `src/lib/site-url.ts` (`SITE_URL`, else Vercel's production domain / deployment URL, else localhost). Everything except Vercel Production deploys is `noindex`.
- The public layout renders schema.org `School` structured data for Google (`components/seo/SchoolJsonLd.tsx`) from the same global.
- Added `getPayloadGlobal()` to `src/data/actions/payload.ts`, the global counterpart of `getPayloadData()`.

### 2026-12-04: i18n for the public site

- Added `src/i18n/` (section 6, "Translations"): Italian, English and Spanish; `getTranslations()` (server, async) and `useTranslations()` / `useLocale()` (client, sync). Locale = choice saved in `localStorage` (mirrored in a cookie for the server), else the browser's languages, else Italian.
- Translations are written in `src/i18n/translations/*.yml` and turned into JSON by `npm run build:translations` (`scripts/build-translations.ts`); a CI step checks the JSON is up to date (section 8).
- New `src/app/(app)/(froebel)/layout.tsx` wraps the public pages in `I18nProvider` inside `<Suspense>`, so they are now partially prerendered. `/home` renders `t("home.title")`. No language selector yet.
- Keys missing from `en.yml`/`es.yml` no longer fail the build: they are listed as a warning and get the Italian text (section 8).
- `npm run check` (`scripts/check-all.ts`) runs every CI check locally and prints a summary; `-- --skip-build` skips the Next.js build (section 9).
- New checks (section 9): ESLint rules `react/jsx-curly-brace-presence` (no `prop={"x"}`) and `i18n/no-untranslated-text` (public-site JSX text must use `t()`), and `npm run check:translations` (fails on unused translation keys; `// i18n-use-comment t("key")` marks computed keys as used), a new CI step.

### 2026-12-02: required reason when rejecting a request

- "Rifiuta" in "Richieste appuntamenti" now opens `requests/DenyRequestModal.tsx` (`openDenyRequestModal()`), with a required "Motivo del rifiuto" field. Placeholder only: the reason is not sent to the server nor saved yet.

### 2026-12-02: confirmed appointments warning on blocked days

- The "Nuova chiusura" / "Blocca orari" modals show how many `CONFIRMED` appointments fall in the selected days or times (`unavailability/ConfirmedAppointmentsAlert.tsx`). An appointment with no time counts against any blocked time of its day. Data from `getConfirmedAppointmentSlots()` (`data/actions/admin/calendar.ts`) via `useQueryConfirmedAppointmentSlots`, under the `confirmed-appointments` query key. Saving is not blocked.
- The "Configurazione parametri" form shows how many upcoming `CONFIRMED` appointments the edited configuration would exclude and the saved one doesn't: on a day of the week no longer bookable, or starting before the day starts, at/after it ends, or during lunch (`isOutsideConfig()` in `lib/booking/slots.ts`; appointment length is not checked). Data from `useQueryUpcomingConfirmedAppointmentSlots`. Saving is not blocked.
- Appointment notes (`appointments.notes`, [database.md](database.md) changelog 2026-12-02): pending requests and confirmed appointments show an info icon next to the parent's name when there are notes (`components/admin-page/AppointmentNotes.tsx`). It opens on mouse hover; click/tap/Enter keeps it open until clicked again, Escape or a click outside.
- `TimeBlockModal` now opens through `modals.open` (`openTimeBlockModal()`), like `ClosureModal`.

### 2026-12-01: staff area, mobile and accessibility pass

- `theme.ts` exports `cssVariablesResolver` (passed to `MantineProvider` in `Providers.tsx`): `--mantine-color-dimmed` is now gray.7 site-wide, as Mantine's gray.6 is below AA on white.
- `/froebel-admin` and its login: `<main>` landmarks, stacked layout below `md`, staff navigation as a `<nav>` of links (not tabs), heading order h1 → h2 → h3, working "Esci" logout link (desktop button, mobile menu), day labels on the calendar, keyboard/tap access to the request date hover card, required fields exposed to assistive tech, colour shades chosen for AA contrast.

### 2026-12-01: staff dashboard, unavailable days and times

- New accordion panel "Giorni e orari non disponibili" (`components/admin-page/panels/UnavailabilityConfig.tsx`): create, edit and delete closures (runs of whole closed days) and days with only some times blocked, on `unavailable_appointment_days` / `unavailable_appointment_times`. Server Actions in `data/actions/admin/unavailability.ts`.
- Panel "Richieste appuntamenti" (`components/admin-page/panels/Requests.tsx`): lists `PENDING` appointments with "Accetta" (→ `CONFIRMED`) and "Rifiuta" (→ `DENIED`, after confirmation). Server Actions in `data/actions/admin/requests.ts`; only `PENDING` rows are updated.
- Added `src/lib/booking/slots.ts`: `buildDaySlots()` turns `config_params` into the day's appointment start times (also meant for the public date picker).

### 2026-12-01: Supabase types generated from `supabase.yml`

- Added `src/types/supabase/supabase.yml`, `scripts/generate-supabase-types.ts`, `npm run types:supabase` (dev dependency `yaml`) and a CI step checking the generated file is up to date (section 8).
- Both Supabase clients are typed with the generated `Database`. Removed the hand-written `src/types/supabase/appointments.ts`.
- `Appointment.time` is now `string | null`, as in the database. The staff calendar now marks a whole-day appointment (no time) as done once the day is over; before, it always showed it as done.

### 2026-11-30: single staff login (Supabase Auth → Payload)

- Added `src/proxy.ts`: refreshes Supabase sessions and gates `/froebel-admin/*` and `/admin/*`; handles logout for both.
- Payload `Users`: local strategy disabled (`enableFields: true`, no schema change), custom `supabase` auth strategy (`src/lib/supabase/payload-strategy.ts`) mapping the Supabase user to the Payload user by email, auto-creating it if missing.
- `/froebel-admin/login` now logs in through the `loginStaff()` Server Action and redirects to `?next=` (validated by `safeNextPath()` in `src/lib/staff-routes.ts`); `/froebel-admin` is the staff dashboard with a button to `/admin`.
- `supabaseAuthConfig()` added to `src/lib/supabase-env.ts`.

### 2026-11-29: Supabase clients

- Added `src/lib/supabase/client.ts` (`createClient()`, browser) and `src/lib/supabase/server.ts` (`createServerClient()`, async, reads/writes auth cookies via `next/headers`), both on `@supabase/ssr` with the publishable key.
- New env var `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`.env.example`, section 7).

### 2026-11-29: `/` redirect moved to `next.config.ts`

- Removed `src/app/(froebel)/page.tsx` (it only called `redirect("/home")`). With `cacheComponents` and `partialPrefetching` on, Next validates `instant` navigation by rendering each segment, and a page that always throws `NEXT_REDIRECT` fails that check. The redirect is now a non-permanent `redirects()` entry in `next.config.ts`.

### 2026-11-29: document created

- Documented the current state: Next.js 16 + Mantine 9 + Payload 3, route groups `(froebel)`, `(payload)`, `mantine`, theme, conventions and gaps.
