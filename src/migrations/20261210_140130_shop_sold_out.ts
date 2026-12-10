import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" ADD COLUMN "shop_price_sold_out" varchar DEFAULT 'Sold out';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_price_sold_out" varchar DEFAULT 'Sold out';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" DROP COLUMN "shop_price_sold_out";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_price_sold_out";`);
}
