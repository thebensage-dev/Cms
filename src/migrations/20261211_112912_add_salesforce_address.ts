import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_pb_map_apps_address" ADD VALUE 'SALESFORCE_URL' BEFORE 'page';
  ALTER TYPE "public"."enum__pb_map_v_apps_address" ADD VALUE 'SALESFORCE_URL' BEFORE 'page';
  ALTER TYPE "public"."enum_projects_address" ADD VALUE 'SALESFORCE_URL';
  ALTER TYPE "public"."enum__projects_v_version_address" ADD VALUE 'SALESFORCE_URL';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pb_map_apps" ALTER COLUMN "address" SET DATA TYPE text;
  ALTER TABLE "pb_map_apps" ALTER COLUMN "address" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum_pb_map_apps_address";
  CREATE TYPE "public"."enum_pb_map_apps_address" AS ENUM('none', 'SITE_URL', 'USER_DIRECTORY_URL', 'API_URL', 'STORYBOOK_URL', 'SHOP_URL', 'page');
  ALTER TABLE "pb_map_apps" ALTER COLUMN "address" SET DEFAULT 'none'::"public"."enum_pb_map_apps_address";
  ALTER TABLE "pb_map_apps" ALTER COLUMN "address" SET DATA TYPE "public"."enum_pb_map_apps_address" USING "address"::"public"."enum_pb_map_apps_address";
  ALTER TABLE "_pb_map_v_apps" ALTER COLUMN "address" SET DATA TYPE text;
  ALTER TABLE "_pb_map_v_apps" ALTER COLUMN "address" SET DEFAULT 'none'::text;
  DROP TYPE "public"."enum__pb_map_v_apps_address";
  CREATE TYPE "public"."enum__pb_map_v_apps_address" AS ENUM('none', 'SITE_URL', 'USER_DIRECTORY_URL', 'API_URL', 'STORYBOOK_URL', 'SHOP_URL', 'page');
  ALTER TABLE "_pb_map_v_apps" ALTER COLUMN "address" SET DEFAULT 'none'::"public"."enum__pb_map_v_apps_address";
  ALTER TABLE "_pb_map_v_apps" ALTER COLUMN "address" SET DATA TYPE "public"."enum__pb_map_v_apps_address" USING "address"::"public"."enum__pb_map_v_apps_address";
  ALTER TABLE "projects" ALTER COLUMN "address" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_address";
  CREATE TYPE "public"."enum_projects_address" AS ENUM('USER_DIRECTORY_URL', 'API_URL', 'STORYBOOK_URL', 'CMS_PUBLIC_URL', 'SHOP_URL');
  ALTER TABLE "projects" ALTER COLUMN "address" SET DATA TYPE "public"."enum_projects_address" USING "address"::"public"."enum_projects_address";
  ALTER TABLE "_projects_v" ALTER COLUMN "version_address" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_version_address";
  CREATE TYPE "public"."enum__projects_v_version_address" AS ENUM('USER_DIRECTORY_URL', 'API_URL', 'STORYBOOK_URL', 'CMS_PUBLIC_URL', 'SHOP_URL');
  ALTER TABLE "_projects_v" ALTER COLUMN "version_address" SET DATA TYPE "public"."enum__projects_v_version_address" USING "version_address"::"public"."enum__projects_v_version_address";`);
}
