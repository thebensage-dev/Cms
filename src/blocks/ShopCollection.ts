import type { Block } from "payload";
import { wordingGroup } from "@/fields/common";
import { COLLECTION } from "@/wording/shop";

export const ShopCollection: Block = {
  slug: "shopCollection",
  dbName: "pb_scol",
  interfaceName: "ShopCollectionBlock",
  labels: { singular: "Collection page", plural: "Collection pages" },
  fields: [wordingGroup("labels", "Labels", COLLECTION)],
};
