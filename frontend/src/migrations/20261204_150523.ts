import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "general_info_levels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "general_info_levels_locales" (
  	"level" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "general_info" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name_name" varchar NOT NULL,
  	"name_full_name" varchar NOT NULL,
  	"name_legal_name" varchar NOT NULL,
  	"name_url" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"address_street" varchar NOT NULL,
  	"address_postal_code" varchar NOT NULL,
  	"address_city" varchar NOT NULL,
  	"address_province" varchar NOT NULL,
  	"address_region" varchar NOT NULL,
  	"address_country" varchar NOT NULL,
  	"school_codes_infanzia" varchar NOT NULL,
  	"school_codes_primaria" varchar NOT NULL,
  	"social_facebook" varchar,
  	"social_instagram" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "general_info_locales" (
  	"opnening_hours" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "contatti" ADD COLUMN "_order" varchar;
  ALTER TABLE "general_info_levels" ADD CONSTRAINT "general_info_levels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."general_info"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "general_info_levels_locales" ADD CONSTRAINT "general_info_levels_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."general_info_levels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "general_info_locales" ADD CONSTRAINT "general_info_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."general_info"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "general_info_levels_order_idx" ON "general_info_levels" USING btree ("_order");
  CREATE INDEX "general_info_levels_parent_id_idx" ON "general_info_levels" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "general_info_levels_locales_locale_parent_id_unique" ON "general_info_levels_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "general_info_levels_locales_parent_id_idx" ON "general_info_levels_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "general_info_locales_locale_parent_id_unique" ON "general_info_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "general_info_locales_parent_id_idx" ON "general_info_locales" USING btree ("_parent_id");
  CREATE INDEX "contatti__order_idx" ON "contatti" USING btree ("_order");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "general_info_levels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "general_info_levels_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "general_info" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "general_info_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "general_info_levels" CASCADE;
  DROP TABLE "general_info_levels_locales" CASCADE;
  DROP TABLE "general_info" CASCADE;
  DROP TABLE "general_info_locales" CASCADE;
  DROP INDEX "contatti__order_idx";
  ALTER TABLE "contatti" DROP COLUMN "_order";`)
}
