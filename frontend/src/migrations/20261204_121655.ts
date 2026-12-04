import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('it', 'en', 'es');
  CREATE TABLE "contatti" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"icona_contatto" varchar NOT NULL,
  	"email_contatto" varchar NOT NULL,
  	"pec_contatto" varchar,
  	"telefono_contatto" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "contatti_locales" (
  	"nome_contatto" varchar NOT NULL,
  	"sottotitolo_contatto" varchar,
  	"informazioni_aggiuntive_contatto" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "contatti_id" integer;
  ALTER TABLE "contatti_locales" ADD CONSTRAINT "contatti_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."contatti"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "contatti_updated_at_idx" ON "contatti" USING btree ("updated_at");
  CREATE INDEX "contatti_created_at_idx" ON "contatti" USING btree ("created_at");
  CREATE UNIQUE INDEX "contatti_locales_locale_parent_id_unique" ON "contatti_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "contatti_locales_parent_id_idx" ON "contatti_locales" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_contatti_fk" FOREIGN KEY ("contatti_id") REFERENCES "public"."contatti"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_contatti_id_idx" ON "payload_locked_documents_rels" USING btree ("contatti_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "contatti" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contatti_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "contatti" CASCADE;
  DROP TABLE "contatti_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_contatti_fk";
  
  DROP INDEX "payload_locked_documents_rels_contatti_id_idx";
  ALTER TABLE "media" DROP COLUMN "_objectkey";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "contatti_id";
  DROP TYPE "public"."_locales";`)
}
