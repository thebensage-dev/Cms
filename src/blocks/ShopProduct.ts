import type { Block } from "payload";
import { wordingGroup } from "@/fields/common";
import { PRODUCT } from "@/wording/shop";

export const ShopProduct: Block = {
  slug: "shopProduct",
  dbName: "pb_sprod",
  interfaceName: "ShopProductBlock",
  labels: { singular: "Product page", plural: "Product pages" },
  fields: [wordingGroup("labels", "Labels", PRODUCT)],
};
