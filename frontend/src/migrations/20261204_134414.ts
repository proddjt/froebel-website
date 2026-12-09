import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contatti" RENAME COLUMN "icona_contatto" TO "icon";
  ALTER TABLE "contatti" RENAME COLUMN "email_contatto" TO "email";
  ALTER TABLE "contatti" RENAME COLUMN "pec_contatto" TO "pec";
  ALTER TABLE "contatti" RENAME COLUMN "telefono_contatto" TO "phone";
  ALTER TABLE "contatti_locales" RENAME COLUMN "nome_contatto" TO "name";
  ALTER TABLE "contatti_locales" RENAME COLUMN "sottotitolo_contatto" TO "subtitle";
  ALTER TABLE "contatti_locales" RENAME COLUMN "informazioni_aggiuntive_contatto" TO "additional_info";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contatti" RENAME COLUMN "icon" TO "icona_contatto";
  ALTER TABLE "contatti" RENAME COLUMN "email" TO "email_contatto";
  ALTER TABLE "contatti" RENAME COLUMN "pec" TO "pec_contatto";
  ALTER TABLE "contatti" RENAME COLUMN "phone" TO "telefono_contatto";
  ALTER TABLE "contatti_locales" RENAME COLUMN "name" TO "nome_contatto";
  ALTER TABLE "contatti_locales" RENAME COLUMN "subtitle" TO "sottotitolo_contatto";
  ALTER TABLE "contatti_locales" RENAME COLUMN "additional_info" TO "informazioni_aggiuntive_contatto";`)
}
