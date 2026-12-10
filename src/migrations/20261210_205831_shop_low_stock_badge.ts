import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" ADD COLUMN "shop_badges_low_stock" varchar DEFAULT 'Only {count} left';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_low_stock" varchar DEFAULT 'Only {count} left';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" DROP COLUMN "shop_badges_low_stock";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_low_stock";`);
}
