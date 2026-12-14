import * as migration_20261127_221500_initial from "./20261127_221500_initial";
import * as migration_20261128_015242_sites_block_sets from "./20261128_015242_sites_block_sets";
import * as migration_20261128_024944_shared_showcase_blocks from "./20261128_024944_shared_showcase_blocks";
import * as migration_20261210_101249_add_shop_address from "./20261210_101249_add_shop_address";
import * as migration_20261210_134007_shop_site from "./20261210_134007_shop_site";
import * as migration_20261210_134810_shop_catalogue_labels from "./20261210_134810_shop_catalogue_labels";
import * as migration_20261210_135610_shop_pages from "./20261210_135610_shop_pages";
import * as migration_20261210_135618_shop_tab_shared_words from "./20261210_135618_shop_tab_shared_words";
import * as migration_20261210_140130_shop_sold_out from "./20261210_140130_shop_sold_out";
import * as migration_20261210_205401_shop_audio_store from "./20261210_205401_shop_audio_store";
import * as migration_20261210_205831_shop_low_stock_badge from "./20261210_205831_shop_low_stock_badge";
import * as migration_20261211_112912_add_salesforce_address from "./20261211_112912_add_salesforce_address";

export const migrations = [
  {
    up: migration_20261127_221500_initial.up,
    down: migration_20261127_221500_initial.down,
    name: "20261127_221500_initial",
  },
  {
    up: migration_20261128_015242_sites_block_sets.up,
    down: migration_20261128_015242_sites_block_sets.down,
    name: "20261128_015242_sites_block_sets",
  },
  {
    up: migration_20261128_024944_shared_showcase_blocks.up,
    down: migration_20261128_024944_shared_showcase_blocks.down,
    name: "20261128_024944_shared_showcase_blocks",
  },
  {
    up: migration_20261210_101249_add_shop_address.up,
    down: migration_20261210_101249_add_shop_address.down,
    name: "20261210_101249_add_shop_address",
  },
  {
    up: migration_20261210_134007_shop_site.up,
    down: migration_20261210_134007_shop_site.down,
    name: "20261210_134007_shop_site",
  },
  {
    up: migration_20261210_134810_shop_catalogue_labels.up,
    down: migration_20261210_134810_shop_catalogue_labels.down,
    name: "20261210_134810_shop_catalogue_labels",
  },
  {
    up: migration_20261210_135610_shop_pages.up,
    down: migration_20261210_135610_shop_pages.down,
    name: "20261210_135610_shop_pages",
  },
  {
    up: migration_20261210_135618_shop_tab_shared_words.up,
    down: migration_20261210_135618_shop_tab_shared_words.down,
    name: "20261210_135618_shop_tab_shared_words",
  },
  {
    up: migration_20261210_140130_shop_sold_out.up,
    down: migration_20261210_140130_shop_sold_out.down,
    name: "20261210_140130_shop_sold_out",
  },
  {
    up: migration_20261210_205401_shop_audio_store.up,
    down: migration_20261210_205401_shop_audio_store.down,
    name: "20261210_205401_shop_audio_store",
  },
  {
    up: migration_20261210_205831_shop_low_stock_badge.up,
    down: migration_20261210_205831_shop_low_stock_badge.down,
    name: "20261210_205831_shop_low_stock_badge",
  },
  {
    up: migration_20261211_112912_add_salesforce_address.up,
    down: migration_20261211_112912_add_salesforce_address.down,
    name: "20261211_112912_add_salesforce_address",
  },
];
