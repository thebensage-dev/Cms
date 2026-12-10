import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" ADD COLUMN "shop_catalogue_breadcrumb" varchar DEFAULT 'Breadcrumb';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_shop_collection" varchar DEFAULT 'Shop {title}';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_breadcrumb" varchar DEFAULT 'Breadcrumb';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_shop_collection" varchar DEFAULT 'Shop {title}';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" DROP COLUMN "shop_catalogue_breadcrumb";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_shop_collection";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_breadcrumb";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_shop_collection";`);
}
