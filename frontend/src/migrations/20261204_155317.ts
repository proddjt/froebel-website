import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "general_info" ADD COLUMN "identity_piva" varchar NOT NULL;
  ALTER TABLE "general_info" ADD COLUMN "social_facebook_handle" varchar;
  ALTER TABLE "general_info" ADD COLUMN "social_instagram_handle" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "general_info" DROP COLUMN "identity_piva";
  ALTER TABLE "general_info" DROP COLUMN "social_facebook_handle";
  ALTER TABLE "general_info" DROP COLUMN "social_instagram_handle";`)
}
