import type { Block } from "payload";
import { actionsField, text, textarea } from "@/fields/common";

export const ShopHero: Block = {
  slug: "shopHero",
  dbName: "pb_shero",
  interfaceName: "ShopHeroBlock",
  labels: { singular: "Shop hero", plural: "Shop heroes" },
  fields: [
    text("eyebrow"),
    text("headline", { required: true }),
    text("highlight", {
      admin: { description: "The headline's end, drawn in the brand gradient." },
    }),
    textarea("intro", {
      required: true,
      admin: {
        description:
          "Shown when the Shopify store has no description of its own. {name} is the site's name.",
      },
    }),
    actionsField(),
  ],
};
