import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pb_sprods_source" AS ENUM('all', 'collection', 'picked');
  CREATE TYPE "public"."enum__pb_sprods_v_source" AS ENUM('all', 'collection', 'picked');
  CREATE TABLE "pb_sprods_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"handle" varchar
  );
  
  CREATE TABLE "pb_scols_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"handle" varchar
  );
  
  CREATE TABLE "_pb_sprods_v_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"handle" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pb_scols_v_collections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"handle" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pb_ssrch" ALTER COLUMN "labels_placeholder" SET DEFAULT 'Speakers, headphones, mugs…';
  ALTER TABLE "pb_ssrch" ALTER COLUMN "labels_no_matches_body" SET DEFAULT 'Try fewer filters or a shorter word.';
  ALTER TABLE "_pb_ssrch_v" ALTER COLUMN "labels_placeholder" SET DEFAULT 'Speakers, headphones, mugs…';
  ALTER TABLE "_pb_ssrch_v" ALTER COLUMN "labels_no_matches_body" SET DEFAULT 'Try fewer filters or a shorter word.';
  ALTER TABLE "sites" ADD COLUMN "shop_badges_new" varchar DEFAULT 'New';
  ALTER TABLE "sites" ADD COLUMN "shop_badges_bestseller" varchar DEFAULT 'Bestseller';
  ALTER TABLE "sites" ADD COLUMN "shop_badges_limited" varchar DEFAULT 'Limited edition';
  ALTER TABLE "sites" ADD COLUMN "shop_badges_save" varchar DEFAULT 'Save {percent}%';
  ALTER TABLE "sites" ADD COLUMN "shop_badges_colours" varchar DEFAULT '{count} colours';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_new" varchar DEFAULT 'New';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_bestseller" varchar DEFAULT 'Bestseller';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_limited" varchar DEFAULT 'Limited edition';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_save" varchar DEFAULT 'Save {percent}%';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_badges_colours" varchar DEFAULT '{count} colours';
  ALTER TABLE "pb_sprods" ADD COLUMN "source" "enum_pb_sprods_source" DEFAULT 'all';
  ALTER TABLE "pb_sprods" ADD COLUMN "collection" varchar;
  ALTER TABLE "pb_sprods" ADD COLUMN "labels_showing" varchar DEFAULT 'Showing {from}–{to} of {count}';
  ALTER TABLE "pb_sprods" ADD COLUMN "labels_pagination" varchar DEFAULT 'Pages';
  ALTER TABLE "pb_sprods" ADD COLUMN "labels_previous" varchar DEFAULT 'Previous';
  ALTER TABLE "pb_sprods" ADD COLUMN "labels_next" varchar DEFAULT 'Next';
  ALTER TABLE "pb_sprods" ADD COLUMN "labels_page_of" varchar DEFAULT 'Page {page} of {pages}';
  ALTER TABLE "pb_sprod" ADD COLUMN "labels_specs_title" varchar DEFAULT 'Tech specs';
  ALTER TABLE "pb_sprod" ADD COLUMN "labels_features" varchar DEFAULT 'Features';
  ALTER TABLE "pb_sprod" ADD COLUMN "labels_low_stock" varchar DEFAULT 'Only {count} left';
  ALTER TABLE "pb_sprod" ADD COLUMN "labels_in_stock" varchar DEFAULT 'In stock';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_results_all" varchar DEFAULT '{count} products';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_filters" varchar DEFAULT 'Filters';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_show_filters" varchar DEFAULT 'Filter';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_category" varchar DEFAULT 'Category';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_features" varchar DEFAULT 'Features';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_brand" varchar DEFAULT 'Brand';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_price" varchar DEFAULT 'Price';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_availability" varchar DEFAULT 'Availability';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_in_stock_only" varchar DEFAULT 'In stock only';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_price_under" varchar DEFAULT 'Under {max}';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_price_between" varchar DEFAULT '{min} to {max}';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_price_over" varchar DEFAULT '{min} and over';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_apply" varchar DEFAULT 'Apply filters';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_clear_all" varchar DEFAULT 'Clear all';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_remove_filter" varchar DEFAULT 'Remove filter: {filter}';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_active_filters" varchar DEFAULT 'Active filters';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_showing" varchar DEFAULT 'Showing {from}–{to} of {count}';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_pagination" varchar DEFAULT 'Pages';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_previous" varchar DEFAULT 'Previous';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_next" varchar DEFAULT 'Next';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_page_of" varchar DEFAULT 'Page {page} of {pages}';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_suggestions" varchar DEFAULT 'Suggestions';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_suggested_products" varchar DEFAULT 'Products';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_suggested_collections" varchar DEFAULT 'Collections';
  ALTER TABLE "pb_ssrch" ADD COLUMN "labels_see_all" varchar DEFAULT 'See all results for “{search}”';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "source" "enum__pb_sprods_v_source" DEFAULT 'all';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "collection" varchar;
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "labels_showing" varchar DEFAULT 'Showing {from}–{to} of {count}';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "labels_pagination" varchar DEFAULT 'Pages';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "labels_previous" varchar DEFAULT 'Previous';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "labels_next" varchar DEFAULT 'Next';
  ALTER TABLE "_pb_sprods_v" ADD COLUMN "labels_page_of" varchar DEFAULT 'Page {page} of {pages}';
  ALTER TABLE "_pb_sprod_v" ADD COLUMN "labels_specs_title" varchar DEFAULT 'Tech specs';
  ALTER TABLE "_pb_sprod_v" ADD COLUMN "labels_features" varchar DEFAULT 'Features';
  ALTER TABLE "_pb_sprod_v" ADD COLUMN "labels_low_stock" varchar DEFAULT 'Only {count} left';
  ALTER TABLE "_pb_sprod_v" ADD COLUMN "labels_in_stock" varchar DEFAULT 'In stock';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_results_all" varchar DEFAULT '{count} products';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_filters" varchar DEFAULT 'Filters';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_show_filters" varchar DEFAULT 'Filter';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_category" varchar DEFAULT 'Category';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_features" varchar DEFAULT 'Features';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_brand" varchar DEFAULT 'Brand';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_price" varchar DEFAULT 'Price';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_availability" varchar DEFAULT 'Availability';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_in_stock_only" varchar DEFAULT 'In stock only';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_price_under" varchar DEFAULT 'Under {max}';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_price_between" varchar DEFAULT '{min} to {max}';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_price_over" varchar DEFAULT '{min} and over';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_apply" varchar DEFAULT 'Apply filters';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_clear_all" varchar DEFAULT 'Clear all';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_remove_filter" varchar DEFAULT 'Remove filter: {filter}';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_active_filters" varchar DEFAULT 'Active filters';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_showing" varchar DEFAULT 'Showing {from}–{to} of {count}';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_pagination" varchar DEFAULT 'Pages';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_previous" varchar DEFAULT 'Previous';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_next" varchar DEFAULT 'Next';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_page_of" varchar DEFAULT 'Page {page} of {pages}';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_suggestions" varchar DEFAULT 'Suggestions';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_suggested_products" varchar DEFAULT 'Products';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_suggested_collections" varchar DEFAULT 'Collections';
  ALTER TABLE "_pb_ssrch_v" ADD COLUMN "labels_see_all" varchar DEFAULT 'See all results for “{search}”';
  ALTER TABLE "pb_sprods_products" ADD CONSTRAINT "pb_sprods_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pb_sprods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_scols_collections" ADD CONSTRAINT "pb_scols_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pb_scols"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_sprods_v_products" ADD CONSTRAINT "_pb_sprods_v_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pb_sprods_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_scols_v_collections" ADD CONSTRAINT "_pb_scols_v_collections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pb_scols_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pb_sprods_products_order_idx" ON "pb_sprods_products" USING btree ("_order");
  CREATE INDEX "pb_sprods_products_parent_id_idx" ON "pb_sprods_products" USING btree ("_parent_id");
  CREATE INDEX "pb_scols_collections_order_idx" ON "pb_scols_collections" USING btree ("_order");
  CREATE INDEX "pb_scols_collections_parent_id_idx" ON "pb_scols_collections" USING btree ("_parent_id");
  CREATE INDEX "_pb_sprods_v_products_order_idx" ON "_pb_sprods_v_products" USING btree ("_order");
  CREATE INDEX "_pb_sprods_v_products_parent_id_idx" ON "_pb_sprods_v_products" USING btree ("_parent_id");
  CREATE INDEX "_pb_scols_v_collections_order_idx" ON "_pb_scols_v_collections" USING btree ("_order");
  CREATE INDEX "_pb_scols_v_collections_parent_id_idx" ON "_pb_scols_v_collections" USING btree ("_parent_id");`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pb_sprods_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pb_scols_collections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pb_sprods_v_products" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pb_scols_v_collections" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pb_sprods_products" CASCADE;
  DROP TABLE "pb_scols_collections" CASCADE;
  DROP TABLE "_pb_sprods_v_products" CASCADE;
  DROP TABLE "_pb_scols_v_collections" CASCADE;
  ALTER TABLE "pb_ssrch" ALTER COLUMN "labels_placeholder" SET DEFAULT 'Mugs, hoodies, notebooks…';
  ALTER TABLE "pb_ssrch" ALTER COLUMN "labels_no_matches_body" SET DEFAULT 'Try a shorter word, or browse the collections.';
  ALTER TABLE "_pb_ssrch_v" ALTER COLUMN "labels_placeholder" SET DEFAULT 'Mugs, hoodies, notebooks…';
  ALTER TABLE "_pb_ssrch_v" ALTER COLUMN "labels_no_matches_body" SET DEFAULT 'Try a shorter word, or browse the collections.';
  ALTER TABLE "sites" DROP COLUMN "shop_badges_new";
  ALTER TABLE "sites" DROP COLUMN "shop_badges_bestseller";
  ALTER TABLE "sites" DROP COLUMN "shop_badges_limited";
  ALTER TABLE "sites" DROP COLUMN "shop_badges_save";
  ALTER TABLE "sites" DROP COLUMN "shop_badges_colours";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_new";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_bestseller";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_limited";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_save";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_badges_colours";
  ALTER TABLE "pb_sprods" DROP COLUMN "source";
  ALTER TABLE "pb_sprods" DROP COLUMN "collection";
  ALTER TABLE "pb_sprods" DROP COLUMN "labels_showing";
  ALTER TABLE "pb_sprods" DROP COLUMN "labels_pagination";
  ALTER TABLE "pb_sprods" DROP COLUMN "labels_previous";
  ALTER TABLE "pb_sprods" DROP COLUMN "labels_next";
  ALTER TABLE "pb_sprods" DROP COLUMN "labels_page_of";
  ALTER TABLE "pb_sprod" DROP COLUMN "labels_specs_title";
  ALTER TABLE "pb_sprod" DROP COLUMN "labels_features";
  ALTER TABLE "pb_sprod" DROP COLUMN "labels_low_stock";
  ALTER TABLE "pb_sprod" DROP COLUMN "labels_in_stock";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_results_all";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_filters";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_show_filters";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_category";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_features";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_brand";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_price";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_availability";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_in_stock_only";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_price_under";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_price_between";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_price_over";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_apply";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_clear_all";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_remove_filter";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_active_filters";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_showing";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_pagination";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_previous";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_next";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_page_of";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_suggestions";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_suggested_products";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_suggested_collections";
  ALTER TABLE "pb_ssrch" DROP COLUMN "labels_see_all";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "source";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "collection";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "labels_showing";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "labels_pagination";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "labels_previous";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "labels_next";
  ALTER TABLE "_pb_sprods_v" DROP COLUMN "labels_page_of";
  ALTER TABLE "_pb_sprod_v" DROP COLUMN "labels_specs_title";
  ALTER TABLE "_pb_sprod_v" DROP COLUMN "labels_features";
  ALTER TABLE "_pb_sprod_v" DROP COLUMN "labels_low_stock";
  ALTER TABLE "_pb_sprod_v" DROP COLUMN "labels_in_stock";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_results_all";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_filters";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_show_filters";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_category";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_features";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_brand";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_price";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_availability";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_in_stock_only";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_price_under";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_price_between";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_price_over";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_apply";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_clear_all";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_remove_filter";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_active_filters";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_showing";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_pagination";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_previous";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_next";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_page_of";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_suggestions";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_suggested_products";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_suggested_collections";
  ALTER TABLE "_pb_ssrch_v" DROP COLUMN "labels_see_all";
  DROP TYPE "public"."enum_pb_sprods_source";
  DROP TYPE "public"."enum__pb_sprods_v_source";`);
}
