import type { Block } from "payload";
import { wordingGroup } from "@/fields/common";
import { SEARCH } from "@/wording/shop";

export const ShopSearch: Block = {
  slug: "shopSearch",
  dbName: "pb_ssrch",
  interfaceName: "ShopSearchBlock",
  labels: { singular: "Product search", plural: "Product searches" },
  fields: [wordingGroup("labels", "Labels", SEARCH)],
};
