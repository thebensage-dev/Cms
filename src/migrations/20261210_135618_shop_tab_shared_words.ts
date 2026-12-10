import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" ADD COLUMN "shop_price_from" varchar DEFAULT 'From';
  ALTER TABLE "sites" ADD COLUMN "shop_price_was" varchar DEFAULT 'Was';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_messages_added" varchar DEFAULT 'Added to your cart.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_messages_pick_option" varchar DEFAULT 'Pick an option first.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_messages_failed" varchar DEFAULT 'Something went wrong. Please try again.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_price_from" varchar DEFAULT 'From';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_price_was" varchar DEFAULT 'Was';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_messages_added" varchar DEFAULT 'Added to your cart.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_messages_pick_option" varchar DEFAULT 'Pick an option first.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_messages_failed" varchar DEFAULT 'Something went wrong. Please try again.';`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "sites" DROP COLUMN "shop_price_from";
  ALTER TABLE "sites" DROP COLUMN "shop_price_was";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_messages_added";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_messages_pick_option";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_messages_failed";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_price_from";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_price_was";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_messages_added";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_messages_pick_option";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_messages_failed";`);
}
