import type { Block } from "payload";
import { text, textarea, wordingGroup } from "@/fields/common";
import { PRODUCTS } from "@/wording/shop";

export const ShopProducts: Block = {
  slug: "shopProducts",
  dbName: "pb_sprods",
  interfaceName: "ShopProductsBlock",
  labels: { singular: "Products", plural: "Products" },
  fields: [
    {
      type: "row",
      fields: [
        text("eyebrow", { admin: { width: "50%" } }),
        text("title", {
          admin: { width: "50%", description: "Leave empty when a page header comes first." },
        }),
      ],
    },
    textarea("intro"),
    {
      type: "row",
      fields: [
        {
          name: "limit",
          label: "How many",
          type: "number",
          min: 1,
          admin: { width: "50%", description: "Leave empty for every product." },
        },
        {
          name: "sortMenu",
          label: "Show the sort menu",
          type: "checkbox",
          admin: { width: "50%" },
        },
      ],
    },
    wordingGroup("labels", "Labels", PRODUCTS),
  ],
};
