import type { Block } from "payload";
import { catalogueList } from "@/blocks/fields";
import { text, textarea, wordingGroup } from "@/fields/common";
import { COLLECTIONS } from "@/wording/shop";

export const ShopCollections: Block = {
  slug: "shopCollections",
  dbName: "pb_scols",
  interfaceName: "ShopCollectionsBlock",
  labels: { singular: "Collections", plural: "Collections" },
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
    catalogueList("collections", "collections", {
      labels: { singular: "Collection", plural: "Collections" },
      admin: {
        description: "Leave empty for every collection. Picked ones are shown in this order.",
      },
    }),
    {
      name: "limit",
      label: "How many",
      type: "number",
      min: 1,
      admin: { description: "Leave empty for every collection." },
    },
    wordingGroup("labels", "Labels", COLLECTIONS),
  ],
};
