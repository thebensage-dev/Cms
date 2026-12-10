import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pb_shero_actions_style" AS ENUM('primary', 'secondary', 'accent', 'ghost');
  CREATE TYPE "public"."enum_pb_shero_actions_size" AS ENUM('default', 'sm', 'lg');
  CREATE TYPE "public"."enum_pb_shero_actions_icon" AS ENUM('Activity', 'ArrowDown', 'ArrowRight', 'ArrowUpRight', 'BellRing', 'Blocks', 'BookOpen', 'Braces', 'Code', 'Compass', 'Container', 'Database', 'Download', 'Eye', 'FileBraces', 'FileCode', 'Filter', 'FingerprintPattern', 'FlaskConical', 'FolderGit2', 'FolderKanban', 'Forward', 'Gauge', 'GitBranch', 'GitPullRequest', 'Globe', 'Inbox', 'KeyRound', 'Laptop', 'Link2', 'ListChecks', 'LockKeyhole', 'LogIn', 'LogOut', 'Mail', 'MailCheck', 'MessagesSquare', 'MoonStar', 'Palette', 'PenTool', 'Repeat', 'Rocket', 'ScrollText', 'Search', 'Send', 'Server', 'ShieldCheck', 'Split', 'Ticket', 'UserCheck', 'UserPlus', 'UserRoundCheck', 'Users', 'Workflow', 'Wrench', 'Zap');
  CREATE TYPE "public"."enum_pb_shero_actions_icon_position" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum_pb_shero_actions_link_type" AS ENUM('page', 'url', 'email', 'project', 'requestAccess', 'apiSpec', 'status', 'mainSite');
  CREATE TYPE "public"."enum__pb_shero_v_actions_style" AS ENUM('primary', 'secondary', 'accent', 'ghost');
  CREATE TYPE "public"."enum__pb_shero_v_actions_size" AS ENUM('default', 'sm', 'lg');
  CREATE TYPE "public"."enum__pb_shero_v_actions_icon" AS ENUM('Activity', 'ArrowDown', 'ArrowRight', 'ArrowUpRight', 'BellRing', 'Blocks', 'BookOpen', 'Braces', 'Code', 'Compass', 'Container', 'Database', 'Download', 'Eye', 'FileBraces', 'FileCode', 'Filter', 'FingerprintPattern', 'FlaskConical', 'FolderGit2', 'FolderKanban', 'Forward', 'Gauge', 'GitBranch', 'GitPullRequest', 'Globe', 'Inbox', 'KeyRound', 'Laptop', 'Link2', 'ListChecks', 'LockKeyhole', 'LogIn', 'LogOut', 'Mail', 'MailCheck', 'MessagesSquare', 'MoonStar', 'Palette', 'PenTool', 'Repeat', 'Rocket', 'ScrollText', 'Search', 'Send', 'Server', 'ShieldCheck', 'Split', 'Ticket', 'UserCheck', 'UserPlus', 'UserRoundCheck', 'Users', 'Workflow', 'Wrench', 'Zap');
  CREATE TYPE "public"."enum__pb_shero_v_actions_icon_position" AS ENUM('start', 'end');
  CREATE TYPE "public"."enum__pb_shero_v_actions_link_type" AS ENUM('page', 'url', 'email', 'project', 'requestAccess', 'apiSpec', 'status', 'mainSite');
  CREATE TABLE "pb_shero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"style" "enum_pb_shero_actions_style" DEFAULT 'primary',
  	"size" "enum_pb_shero_actions_size" DEFAULT 'default',
  	"icon" "enum_pb_shero_actions_icon",
  	"icon_position" "enum_pb_shero_actions_icon_position" DEFAULT 'end',
  	"link_type" "enum_pb_shero_actions_link_type" DEFAULT 'page',
  	"link_new_tab" boolean,
  	"link_page_id" integer,
  	"link_url" varchar,
  	"link_project_id" integer,
  	"link_project_target" "target" DEFAULT 'default',
  	"link_request_app" "app",
  	"link_anchor" varchar,
  	"link_download" varchar
  );
  
  CREATE TABLE "pb_shero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"headline" varchar,
  	"highlight" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_sprods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"limit" numeric,
  	"sort_menu" boolean,
  	"labels_no_products" varchar DEFAULT 'No products yet. Run npm run seed to add the sample catalogue.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_scols" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"limit" numeric,
  	"labels_shop_collection" varchar DEFAULT 'Shop {title}',
  	"labels_all_collections" varchar DEFAULT 'All {count} collections',
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_scol" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"labels_eyebrow" varchar DEFAULT 'Collection · {count} products',
  	"labels_empty" varchar DEFAULT 'Nothing in this collection yet.',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_sprod" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"labels_quantity" varchar DEFAULT 'Quantity',
  	"labels_add_to_cart" varchar DEFAULT 'Add to cart',
  	"labels_adding" varchar DEFAULT 'Adding…',
  	"labels_sold_out" varchar DEFAULT 'Sold out',
  	"labels_unavailable" varchar DEFAULT 'Unavailable',
  	"labels_no_combination" varchar DEFAULT 'That combination isn''t available.',
  	"labels_view_cart" varchar DEFAULT 'View cart',
  	"labels_show_photo" varchar DEFAULT 'Show photo {n} of {total}',
  	"labels_related_eyebrow" varchar DEFAULT 'More to see',
  	"labels_related_title" varchar DEFAULT 'You might also like',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_ssrch" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"labels_label" varchar DEFAULT 'Search products',
  	"labels_placeholder" varchar DEFAULT 'Mugs, hoodies, notebooks…',
  	"labels_button" varchar DEFAULT 'Search',
  	"labels_results_one" varchar DEFAULT '{count} result for “{search}”',
  	"labels_results_many" varchar DEFAULT '{count} results for “{search}”',
  	"labels_no_matches_title" varchar DEFAULT 'No matches',
  	"labels_no_matches_body" varchar DEFAULT 'Try a shorter word, or browse the collections.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pb_scart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"labels_item_one" varchar DEFAULT '{count} item',
  	"labels_item_many" varchar DEFAULT '{count} items',
  	"labels_empty_title" varchar DEFAULT 'Your cart is empty',
  	"labels_empty_body" varchar DEFAULT 'Products you add to your cart appear here.',
  	"labels_start_shopping" varchar DEFAULT 'Start shopping',
  	"labels_each" varchar DEFAULT '{price} each',
  	"labels_quantity" varchar DEFAULT 'Quantity',
  	"labels_one_fewer" varchar DEFAULT 'One fewer',
  	"labels_one_more" varchar DEFAULT 'One more',
  	"labels_remove" varchar DEFAULT 'Remove {title}',
  	"labels_summary" varchar DEFAULT 'Summary',
  	"labels_items" varchar DEFAULT 'Items',
  	"labels_subtotal" varchar DEFAULT 'Subtotal',
  	"labels_shipping_note" varchar DEFAULT 'Shipping and taxes are worked out at checkout.',
  	"labels_checkout" varchar DEFAULT 'Checkout',
  	"labels_test_card" varchar DEFAULT 'Test mode: pay with card number 1, any future expiry date and any security code.',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_shero_v_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"style" "enum__pb_shero_v_actions_style" DEFAULT 'primary',
  	"size" "enum__pb_shero_v_actions_size" DEFAULT 'default',
  	"icon" "enum__pb_shero_v_actions_icon",
  	"icon_position" "enum__pb_shero_v_actions_icon_position" DEFAULT 'end',
  	"link_type" "enum__pb_shero_v_actions_link_type" DEFAULT 'page',
  	"link_new_tab" boolean,
  	"link_page_id" integer,
  	"link_url" varchar,
  	"link_project_id" integer,
  	"link_project_target" "target" DEFAULT 'default',
  	"link_request_app" "app",
  	"link_anchor" varchar,
  	"link_download" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pb_shero_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"headline" varchar,
  	"highlight" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_sprods_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"limit" numeric,
  	"sort_menu" boolean,
  	"labels_no_products" varchar DEFAULT 'No products yet. Run npm run seed to add the sample catalogue.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_scols_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"limit" numeric,
  	"labels_shop_collection" varchar DEFAULT 'Shop {title}',
  	"labels_all_collections" varchar DEFAULT 'All {count} collections',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_scol_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"labels_eyebrow" varchar DEFAULT 'Collection · {count} products',
  	"labels_empty" varchar DEFAULT 'Nothing in this collection yet.',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_sprod_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"labels_quantity" varchar DEFAULT 'Quantity',
  	"labels_add_to_cart" varchar DEFAULT 'Add to cart',
  	"labels_adding" varchar DEFAULT 'Adding…',
  	"labels_sold_out" varchar DEFAULT 'Sold out',
  	"labels_unavailable" varchar DEFAULT 'Unavailable',
  	"labels_no_combination" varchar DEFAULT 'That combination isn''t available.',
  	"labels_view_cart" varchar DEFAULT 'View cart',
  	"labels_show_photo" varchar DEFAULT 'Show photo {n} of {total}',
  	"labels_related_eyebrow" varchar DEFAULT 'More to see',
  	"labels_related_title" varchar DEFAULT 'You might also like',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_ssrch_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"labels_label" varchar DEFAULT 'Search products',
  	"labels_placeholder" varchar DEFAULT 'Mugs, hoodies, notebooks…',
  	"labels_button" varchar DEFAULT 'Search',
  	"labels_results_one" varchar DEFAULT '{count} result for “{search}”',
  	"labels_results_many" varchar DEFAULT '{count} results for “{search}”',
  	"labels_no_matches_title" varchar DEFAULT 'No matches',
  	"labels_no_matches_body" varchar DEFAULT 'Try a shorter word, or browse the collections.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pb_scart_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"labels_item_one" varchar DEFAULT '{count} item',
  	"labels_item_many" varchar DEFAULT '{count} items',
  	"labels_empty_title" varchar DEFAULT 'Your cart is empty',
  	"labels_empty_body" varchar DEFAULT 'Products you add to your cart appear here.',
  	"labels_start_shopping" varchar DEFAULT 'Start shopping',
  	"labels_each" varchar DEFAULT '{price} each',
  	"labels_quantity" varchar DEFAULT 'Quantity',
  	"labels_one_fewer" varchar DEFAULT 'One fewer',
  	"labels_one_more" varchar DEFAULT 'One more',
  	"labels_remove" varchar DEFAULT 'Remove {title}',
  	"labels_summary" varchar DEFAULT 'Summary',
  	"labels_items" varchar DEFAULT 'Items',
  	"labels_subtotal" varchar DEFAULT 'Subtotal',
  	"labels_shipping_note" varchar DEFAULT 'Shipping and taxes are worked out at checkout.',
  	"labels_checkout" varchar DEFAULT 'Checkout',
  	"labels_test_card" varchar DEFAULT 'Test mode: pay with card number 1, any future expiry date and any security code.',
  	"labels_breadcrumb" varchar DEFAULT 'Breadcrumb',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pb_shero_actions" ADD CONSTRAINT "pb_shero_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pb_shero_actions" ADD CONSTRAINT "pb_shero_actions_link_project_id_projects_id_fk" FOREIGN KEY ("link_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pb_shero_actions" ADD CONSTRAINT "pb_shero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pb_shero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_shero" ADD CONSTRAINT "pb_shero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_sprods" ADD CONSTRAINT "pb_sprods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_scols" ADD CONSTRAINT "pb_scols_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_scol" ADD CONSTRAINT "pb_scol_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_sprod" ADD CONSTRAINT "pb_sprod_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_ssrch" ADD CONSTRAINT "pb_ssrch_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pb_scart" ADD CONSTRAINT "pb_scart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_shero_v_actions" ADD CONSTRAINT "_pb_shero_v_actions_link_page_id_pages_id_fk" FOREIGN KEY ("link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pb_shero_v_actions" ADD CONSTRAINT "_pb_shero_v_actions_link_project_id_projects_id_fk" FOREIGN KEY ("link_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pb_shero_v_actions" ADD CONSTRAINT "_pb_shero_v_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pb_shero_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_shero_v" ADD CONSTRAINT "_pb_shero_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_sprods_v" ADD CONSTRAINT "_pb_sprods_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_scols_v" ADD CONSTRAINT "_pb_scols_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_scol_v" ADD CONSTRAINT "_pb_scol_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_sprod_v" ADD CONSTRAINT "_pb_sprod_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_ssrch_v" ADD CONSTRAINT "_pb_ssrch_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pb_scart_v" ADD CONSTRAINT "_pb_scart_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pb_shero_actions_order_idx" ON "pb_shero_actions" USING btree ("_order");
  CREATE INDEX "pb_shero_actions_parent_id_idx" ON "pb_shero_actions" USING btree ("_parent_id");
  CREATE INDEX "pb_shero_actions_link_link_page_idx" ON "pb_shero_actions" USING btree ("link_page_id");
  CREATE INDEX "pb_shero_actions_link_link_project_idx" ON "pb_shero_actions" USING btree ("link_project_id");
  CREATE INDEX "pb_shero_order_idx" ON "pb_shero" USING btree ("_order");
  CREATE INDEX "pb_shero_parent_id_idx" ON "pb_shero" USING btree ("_parent_id");
  CREATE INDEX "pb_shero_path_idx" ON "pb_shero" USING btree ("_path");
  CREATE INDEX "pb_sprods_order_idx" ON "pb_sprods" USING btree ("_order");
  CREATE INDEX "pb_sprods_parent_id_idx" ON "pb_sprods" USING btree ("_parent_id");
  CREATE INDEX "pb_sprods_path_idx" ON "pb_sprods" USING btree ("_path");
  CREATE INDEX "pb_scols_order_idx" ON "pb_scols" USING btree ("_order");
  CREATE INDEX "pb_scols_parent_id_idx" ON "pb_scols" USING btree ("_parent_id");
  CREATE INDEX "pb_scols_path_idx" ON "pb_scols" USING btree ("_path");
  CREATE INDEX "pb_scol_order_idx" ON "pb_scol" USING btree ("_order");
  CREATE INDEX "pb_scol_parent_id_idx" ON "pb_scol" USING btree ("_parent_id");
  CREATE INDEX "pb_scol_path_idx" ON "pb_scol" USING btree ("_path");
  CREATE INDEX "pb_sprod_order_idx" ON "pb_sprod" USING btree ("_order");
  CREATE INDEX "pb_sprod_parent_id_idx" ON "pb_sprod" USING btree ("_parent_id");
  CREATE INDEX "pb_sprod_path_idx" ON "pb_sprod" USING btree ("_path");
  CREATE INDEX "pb_ssrch_order_idx" ON "pb_ssrch" USING btree ("_order");
  CREATE INDEX "pb_ssrch_parent_id_idx" ON "pb_ssrch" USING btree ("_parent_id");
  CREATE INDEX "pb_ssrch_path_idx" ON "pb_ssrch" USING btree ("_path");
  CREATE INDEX "pb_scart_order_idx" ON "pb_scart" USING btree ("_order");
  CREATE INDEX "pb_scart_parent_id_idx" ON "pb_scart" USING btree ("_parent_id");
  CREATE INDEX "pb_scart_path_idx" ON "pb_scart" USING btree ("_path");
  CREATE INDEX "_pb_shero_v_actions_order_idx" ON "_pb_shero_v_actions" USING btree ("_order");
  CREATE INDEX "_pb_shero_v_actions_parent_id_idx" ON "_pb_shero_v_actions" USING btree ("_parent_id");
  CREATE INDEX "_pb_shero_v_actions_link_link_page_idx" ON "_pb_shero_v_actions" USING btree ("link_page_id");
  CREATE INDEX "_pb_shero_v_actions_link_link_project_idx" ON "_pb_shero_v_actions" USING btree ("link_project_id");
  CREATE INDEX "_pb_shero_v_order_idx" ON "_pb_shero_v" USING btree ("_order");
  CREATE INDEX "_pb_shero_v_parent_id_idx" ON "_pb_shero_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_shero_v_path_idx" ON "_pb_shero_v" USING btree ("_path");
  CREATE INDEX "_pb_sprods_v_order_idx" ON "_pb_sprods_v" USING btree ("_order");
  CREATE INDEX "_pb_sprods_v_parent_id_idx" ON "_pb_sprods_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_sprods_v_path_idx" ON "_pb_sprods_v" USING btree ("_path");
  CREATE INDEX "_pb_scols_v_order_idx" ON "_pb_scols_v" USING btree ("_order");
  CREATE INDEX "_pb_scols_v_parent_id_idx" ON "_pb_scols_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_scols_v_path_idx" ON "_pb_scols_v" USING btree ("_path");
  CREATE INDEX "_pb_scol_v_order_idx" ON "_pb_scol_v" USING btree ("_order");
  CREATE INDEX "_pb_scol_v_parent_id_idx" ON "_pb_scol_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_scol_v_path_idx" ON "_pb_scol_v" USING btree ("_path");
  CREATE INDEX "_pb_sprod_v_order_idx" ON "_pb_sprod_v" USING btree ("_order");
  CREATE INDEX "_pb_sprod_v_parent_id_idx" ON "_pb_sprod_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_sprod_v_path_idx" ON "_pb_sprod_v" USING btree ("_path");
  CREATE INDEX "_pb_ssrch_v_order_idx" ON "_pb_ssrch_v" USING btree ("_order");
  CREATE INDEX "_pb_ssrch_v_parent_id_idx" ON "_pb_ssrch_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_ssrch_v_path_idx" ON "_pb_ssrch_v" USING btree ("_path");
  CREATE INDEX "_pb_scart_v_order_idx" ON "_pb_scart_v" USING btree ("_order");
  CREATE INDEX "_pb_scart_v_parent_id_idx" ON "_pb_scart_v" USING btree ("_parent_id");
  CREATE INDEX "_pb_scart_v_path_idx" ON "_pb_scart_v" USING btree ("_path");
  ALTER TABLE "sites" DROP COLUMN "shop_home_hero_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_home_hero_title";
  ALTER TABLE "sites" DROP COLUMN "shop_home_hero_highlight";
  ALTER TABLE "sites" DROP COLUMN "shop_home_hero_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_home_shop_all";
  ALTER TABLE "sites" DROP COLUMN "shop_home_browse_collections";
  ALTER TABLE "sites" DROP COLUMN "shop_home_collections_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_home_collections_title";
  ALTER TABLE "sites" DROP COLUMN "shop_home_collections_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_home_all_collections";
  ALTER TABLE "sites" DROP COLUMN "shop_home_popular_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_home_popular_title";
  ALTER TABLE "sites" DROP COLUMN "shop_home_popular_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_home_no_products";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_home";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_breadcrumb";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_products_title";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_products_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_collections_title";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_collections_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_collection_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_collection_empty";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_shop_collection";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_search_title";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_search_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_search_label";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_search_placeholder";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_search_button";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_results_one";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_results_many";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_no_matches_title";
  ALTER TABLE "sites" DROP COLUMN "shop_catalogue_no_matches_body";
  ALTER TABLE "sites" DROP COLUMN "shop_product_from";
  ALTER TABLE "sites" DROP COLUMN "shop_product_was";
  ALTER TABLE "sites" DROP COLUMN "shop_product_quantity";
  ALTER TABLE "sites" DROP COLUMN "shop_product_add_to_cart";
  ALTER TABLE "sites" DROP COLUMN "shop_product_adding";
  ALTER TABLE "sites" DROP COLUMN "shop_product_sold_out";
  ALTER TABLE "sites" DROP COLUMN "shop_product_unavailable";
  ALTER TABLE "sites" DROP COLUMN "shop_product_no_combination";
  ALTER TABLE "sites" DROP COLUMN "shop_product_view_cart";
  ALTER TABLE "sites" DROP COLUMN "shop_product_show_photo";
  ALTER TABLE "sites" DROP COLUMN "shop_product_related_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_product_related_title";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_eyebrow";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_title";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_intro";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_item_one";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_item_many";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_empty_title";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_empty_body";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_start_shopping";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_each";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_quantity";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_one_fewer";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_one_more";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_remove";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_summary";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_items";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_subtotal";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_shipping_note";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_checkout";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_test_card";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_added";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_pick_option";
  ALTER TABLE "sites" DROP COLUMN "shop_cart_failed";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_hero_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_hero_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_hero_highlight";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_hero_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_shop_all";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_browse_collections";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_collections_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_collections_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_collections_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_all_collections";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_popular_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_popular_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_popular_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_home_no_products";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_home";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_breadcrumb";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_products_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_products_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_collections_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_collections_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_collection_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_collection_empty";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_shop_collection";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_search_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_search_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_search_label";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_search_placeholder";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_search_button";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_results_one";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_results_many";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_no_matches_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_catalogue_no_matches_body";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_from";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_was";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_quantity";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_add_to_cart";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_adding";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_sold_out";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_unavailable";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_no_combination";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_view_cart";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_show_photo";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_related_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_product_related_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_eyebrow";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_intro";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_item_one";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_item_many";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_empty_title";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_empty_body";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_start_shopping";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_each";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_quantity";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_one_fewer";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_one_more";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_remove";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_summary";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_items";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_subtotal";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_shipping_note";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_checkout";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_test_card";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_added";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_pick_option";
  ALTER TABLE "_sites_v" DROP COLUMN "version_shop_cart_failed";`);
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pb_shero_actions" CASCADE;
  DROP TABLE "pb_shero" CASCADE;
  DROP TABLE "pb_sprods" CASCADE;
  DROP TABLE "pb_scols" CASCADE;
  DROP TABLE "pb_scol" CASCADE;
  DROP TABLE "pb_sprod" CASCADE;
  DROP TABLE "pb_ssrch" CASCADE;
  DROP TABLE "pb_scart" CASCADE;
  DROP TABLE "_pb_shero_v_actions" CASCADE;
  DROP TABLE "_pb_shero_v" CASCADE;
  DROP TABLE "_pb_sprods_v" CASCADE;
  DROP TABLE "_pb_scols_v" CASCADE;
  DROP TABLE "_pb_scol_v" CASCADE;
  DROP TABLE "_pb_sprod_v" CASCADE;
  DROP TABLE "_pb_ssrch_v" CASCADE;
  DROP TABLE "_pb_scart_v" CASCADE;
  ALTER TABLE "sites" ADD COLUMN "shop_home_hero_eyebrow" varchar DEFAULT 'Sample store · Shopify';
  ALTER TABLE "sites" ADD COLUMN "shop_home_hero_title" varchar DEFAULT 'Everyday goods,';
  ALTER TABLE "sites" ADD COLUMN "shop_home_hero_highlight" varchar DEFAULT 'checked out on Shopify.';
  ALTER TABLE "sites" ADD COLUMN "shop_home_hero_intro" varchar DEFAULT '{name} is a demo: browse the catalogue, fill a cart and pay with a test card. Products, carts and orders live in Shopify; this site is the shop window.';
  ALTER TABLE "sites" ADD COLUMN "shop_home_shop_all" varchar DEFAULT 'Shop everything';
  ALTER TABLE "sites" ADD COLUMN "shop_home_browse_collections" varchar DEFAULT 'Browse collections';
  ALTER TABLE "sites" ADD COLUMN "shop_home_collections_eyebrow" varchar DEFAULT 'Collections';
  ALTER TABLE "sites" ADD COLUMN "shop_home_collections_title" varchar DEFAULT 'Shop by collection';
  ALTER TABLE "sites" ADD COLUMN "shop_home_collections_intro" varchar DEFAULT 'The catalogue grouped the way the store owner set it up in Shopify.';
  ALTER TABLE "sites" ADD COLUMN "shop_home_all_collections" varchar DEFAULT 'All {count} collections';
  ALTER TABLE "sites" ADD COLUMN "shop_home_popular_eyebrow" varchar DEFAULT 'Popular';
  ALTER TABLE "sites" ADD COLUMN "shop_home_popular_title" varchar DEFAULT 'Popular right now';
  ALTER TABLE "sites" ADD COLUMN "shop_home_popular_intro" varchar DEFAULT 'Shopify''s best sellers, straight from the Storefront API.';
  ALTER TABLE "sites" ADD COLUMN "shop_home_no_products" varchar DEFAULT 'No products yet. Run npm run seed to add the sample catalogue.';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_home" varchar DEFAULT 'Home';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_breadcrumb" varchar DEFAULT 'Breadcrumb';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_eyebrow" varchar DEFAULT 'Catalogue';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_products_title" varchar DEFAULT 'All products';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_products_intro" varchar DEFAULT '{count} products across apparel, drinkware, desk and home.';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_collections_title" varchar DEFAULT 'Collections';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_collections_intro" varchar DEFAULT 'The catalogue, grouped the way the store owner set it up in Shopify.';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_collection_eyebrow" varchar DEFAULT 'Collection · {count} products';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_collection_empty" varchar DEFAULT 'Nothing in this collection yet.';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_shop_collection" varchar DEFAULT 'Shop {title}';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_search_title" varchar DEFAULT 'Search';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_search_intro" varchar DEFAULT 'Search every product''s name, description and tags.';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_search_label" varchar DEFAULT 'Search products';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_search_placeholder" varchar DEFAULT 'Mugs, hoodies, notebooks…';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_search_button" varchar DEFAULT 'Search';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_results_one" varchar DEFAULT '{count} result for “{search}”';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_results_many" varchar DEFAULT '{count} results for “{search}”';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_no_matches_title" varchar DEFAULT 'No matches';
  ALTER TABLE "sites" ADD COLUMN "shop_catalogue_no_matches_body" varchar DEFAULT 'Try a shorter word, or browse the collections.';
  ALTER TABLE "sites" ADD COLUMN "shop_product_from" varchar DEFAULT 'From';
  ALTER TABLE "sites" ADD COLUMN "shop_product_was" varchar DEFAULT 'Was';
  ALTER TABLE "sites" ADD COLUMN "shop_product_quantity" varchar DEFAULT 'Quantity';
  ALTER TABLE "sites" ADD COLUMN "shop_product_add_to_cart" varchar DEFAULT 'Add to cart';
  ALTER TABLE "sites" ADD COLUMN "shop_product_adding" varchar DEFAULT 'Adding…';
  ALTER TABLE "sites" ADD COLUMN "shop_product_sold_out" varchar DEFAULT 'Sold out';
  ALTER TABLE "sites" ADD COLUMN "shop_product_unavailable" varchar DEFAULT 'Unavailable';
  ALTER TABLE "sites" ADD COLUMN "shop_product_no_combination" varchar DEFAULT 'That combination isn''t available.';
  ALTER TABLE "sites" ADD COLUMN "shop_product_view_cart" varchar DEFAULT 'View cart';
  ALTER TABLE "sites" ADD COLUMN "shop_product_show_photo" varchar DEFAULT 'Show photo {n} of {total}';
  ALTER TABLE "sites" ADD COLUMN "shop_product_related_eyebrow" varchar DEFAULT 'More to see';
  ALTER TABLE "sites" ADD COLUMN "shop_product_related_title" varchar DEFAULT 'You might also like';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_eyebrow" varchar DEFAULT 'Cart';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_title" varchar DEFAULT 'Your cart';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_intro" varchar DEFAULT '{items}, ready for Shopify''s test checkout.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_item_one" varchar DEFAULT '{count} item';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_item_many" varchar DEFAULT '{count} items';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_empty_title" varchar DEFAULT 'Your cart is empty';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_empty_body" varchar DEFAULT 'Products you add to your cart appear here.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_start_shopping" varchar DEFAULT 'Start shopping';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_each" varchar DEFAULT '{price} each';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_quantity" varchar DEFAULT 'Quantity';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_one_fewer" varchar DEFAULT 'One fewer';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_one_more" varchar DEFAULT 'One more';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_remove" varchar DEFAULT 'Remove {title}';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_summary" varchar DEFAULT 'Summary';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_items" varchar DEFAULT 'Items';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_subtotal" varchar DEFAULT 'Subtotal';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_shipping_note" varchar DEFAULT 'Shipping and taxes are worked out at checkout.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_checkout" varchar DEFAULT 'Checkout';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_test_card" varchar DEFAULT 'Test mode: pay with card number 1, any future expiry date and any security code.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_added" varchar DEFAULT 'Added to your cart.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_pick_option" varchar DEFAULT 'Pick an option first.';
  ALTER TABLE "sites" ADD COLUMN "shop_cart_failed" varchar DEFAULT 'Something went wrong. Please try again.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_hero_eyebrow" varchar DEFAULT 'Sample store · Shopify';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_hero_title" varchar DEFAULT 'Everyday goods,';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_hero_highlight" varchar DEFAULT 'checked out on Shopify.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_hero_intro" varchar DEFAULT '{name} is a demo: browse the catalogue, fill a cart and pay with a test card. Products, carts and orders live in Shopify; this site is the shop window.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_shop_all" varchar DEFAULT 'Shop everything';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_browse_collections" varchar DEFAULT 'Browse collections';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_collections_eyebrow" varchar DEFAULT 'Collections';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_collections_title" varchar DEFAULT 'Shop by collection';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_collections_intro" varchar DEFAULT 'The catalogue grouped the way the store owner set it up in Shopify.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_all_collections" varchar DEFAULT 'All {count} collections';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_popular_eyebrow" varchar DEFAULT 'Popular';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_popular_title" varchar DEFAULT 'Popular right now';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_popular_intro" varchar DEFAULT 'Shopify''s best sellers, straight from the Storefront API.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_home_no_products" varchar DEFAULT 'No products yet. Run npm run seed to add the sample catalogue.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_home" varchar DEFAULT 'Home';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_breadcrumb" varchar DEFAULT 'Breadcrumb';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_eyebrow" varchar DEFAULT 'Catalogue';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_products_title" varchar DEFAULT 'All products';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_products_intro" varchar DEFAULT '{count} products across apparel, drinkware, desk and home.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_collections_title" varchar DEFAULT 'Collections';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_collections_intro" varchar DEFAULT 'The catalogue, grouped the way the store owner set it up in Shopify.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_collection_eyebrow" varchar DEFAULT 'Collection · {count} products';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_collection_empty" varchar DEFAULT 'Nothing in this collection yet.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_shop_collection" varchar DEFAULT 'Shop {title}';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_search_title" varchar DEFAULT 'Search';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_search_intro" varchar DEFAULT 'Search every product''s name, description and tags.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_search_label" varchar DEFAULT 'Search products';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_search_placeholder" varchar DEFAULT 'Mugs, hoodies, notebooks…';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_search_button" varchar DEFAULT 'Search';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_results_one" varchar DEFAULT '{count} result for “{search}”';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_results_many" varchar DEFAULT '{count} results for “{search}”';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_no_matches_title" varchar DEFAULT 'No matches';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_catalogue_no_matches_body" varchar DEFAULT 'Try a shorter word, or browse the collections.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_from" varchar DEFAULT 'From';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_was" varchar DEFAULT 'Was';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_quantity" varchar DEFAULT 'Quantity';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_add_to_cart" varchar DEFAULT 'Add to cart';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_adding" varchar DEFAULT 'Adding…';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_sold_out" varchar DEFAULT 'Sold out';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_unavailable" varchar DEFAULT 'Unavailable';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_no_combination" varchar DEFAULT 'That combination isn''t available.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_view_cart" varchar DEFAULT 'View cart';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_show_photo" varchar DEFAULT 'Show photo {n} of {total}';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_related_eyebrow" varchar DEFAULT 'More to see';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_product_related_title" varchar DEFAULT 'You might also like';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_eyebrow" varchar DEFAULT 'Cart';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_title" varchar DEFAULT 'Your cart';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_intro" varchar DEFAULT '{items}, ready for Shopify''s test checkout.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_item_one" varchar DEFAULT '{count} item';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_item_many" varchar DEFAULT '{count} items';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_empty_title" varchar DEFAULT 'Your cart is empty';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_empty_body" varchar DEFAULT 'Products you add to your cart appear here.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_start_shopping" varchar DEFAULT 'Start shopping';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_each" varchar DEFAULT '{price} each';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_quantity" varchar DEFAULT 'Quantity';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_one_fewer" varchar DEFAULT 'One fewer';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_one_more" varchar DEFAULT 'One more';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_remove" varchar DEFAULT 'Remove {title}';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_summary" varchar DEFAULT 'Summary';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_items" varchar DEFAULT 'Items';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_subtotal" varchar DEFAULT 'Subtotal';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_shipping_note" varchar DEFAULT 'Shipping and taxes are worked out at checkout.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_checkout" varchar DEFAULT 'Checkout';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_test_card" varchar DEFAULT 'Test mode: pay with card number 1, any future expiry date and any security code.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_added" varchar DEFAULT 'Added to your cart.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_pick_option" varchar DEFAULT 'Pick an option first.';
  ALTER TABLE "_sites_v" ADD COLUMN "version_shop_cart_failed" varchar DEFAULT 'Something went wrong. Please try again.';
  DROP TYPE "public"."enum_pb_shero_actions_style";
  DROP TYPE "public"."enum_pb_shero_actions_size";
  DROP TYPE "public"."enum_pb_shero_actions_icon";
  DROP TYPE "public"."enum_pb_shero_actions_icon_position";
  DROP TYPE "public"."enum_pb_shero_actions_link_type";
  DROP TYPE "public"."enum__pb_shero_v_actions_style";
  DROP TYPE "public"."enum__pb_shero_v_actions_size";
  DROP TYPE "public"."enum__pb_shero_v_actions_icon";
  DROP TYPE "public"."enum__pb_shero_v_actions_icon_position";
  DROP TYPE "public"."enum__pb_shero_v_actions_link_type";`);
}
