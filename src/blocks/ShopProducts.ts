import type { Block } from "payload";
import { catalogueHandle, catalogueList } from "@/blocks/fields";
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
      name: "source",
      label: "Which products",
      type: "radio",
      defaultValue: "all",
      options: [
        { value: "all", label: "The whole catalogue" },
        { value: "collection", label: "One collection" },
        { value: "picked", label: "Products I pick" },
      ],
      admin: { layout: "horizontal" },
    },
    catalogueHandle("collection", "collections", {
      admin: { condition: (_, block) => block?.source === "collection" },
    }),
    catalogueList("products", "products", {
      labels: { singular: "Product", plural: "Products" },
      admin: {
        condition: (_, block) => block?.source === "picked",
        description: "Shown in this order.",
      },
    }),
    {
      type: "row",
      fields: [
        {
          name: "limit",
          label: "How many",
          type: "number",
          min: 1,
          admin: { width: "50%", description: "Leave empty for every product, 12 to a page." },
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
