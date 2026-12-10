import type { Block } from "payload";
import { text, textarea, wordingGroup } from "@/fields/common";
import { CART } from "@/wording/shop";

export const ShopCart: Block = {
  slug: "shopCart",
  dbName: "pb_scart",
  interfaceName: "ShopCartBlock",
  labels: { singular: "Cart", plural: "Carts" },
  fields: [
    {
      type: "row",
      fields: [
        text("eyebrow", { admin: { width: "50%" } }),
        text("title", { required: true, admin: { width: "50%" } }),
      ],
    },
    textarea("intro", {
      required: true,
      admin: { description: "Under the title when the cart has items. {items} is the count." },
    }),
    wordingGroup("labels", "Labels", CART),
  ],
};
