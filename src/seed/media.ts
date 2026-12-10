import path from "node:path";

/**
 * The images the seed uploads (from `seed-media/` at the repo root, copied into the image):
 * screenshots of this CMS, Storybook and the Shop for the main site's CMS, Shared UI and Shop pages.
 * Refer to one with `media(name)`.
 */
export const seedMedia = [
  {
    name: "cms-dashboard",
    file: "cms-dashboard.webp",
    alt: "The CMS dashboard: the Portfolio and User Directory sites, each with its list of pages and a link to its settings.",
  },
  {
    name: "cms-live-preview",
    file: "cms-live-preview.webp",
    alt: "Editing the CMS page in the CMS: its blocks listed on the left, and the page itself on the right in Live Preview.",
  },
  {
    name: "cms-site-settings",
    file: "cms-site-settings.webp",
    alt: "The Portfolio site's settings in the CMS, with tabs for general details, header, footer, interface wording, preview and the page-not-found message.",
  },
  {
    name: "storybook-component",
    file: "storybook-component.webp",
    alt: "Storybook's page for the PageIntro component: the component list on the left, a live example and the table of its props.",
  },
  {
    name: "storybook-colours",
    file: "storybook-colours.webp",
    alt: "Storybook's colour palette: each role, such as background, surface and primary, with its light and dark value and what it's for.",
  },
  {
    name: "shop-home",
    file: "shop-home.webp",
    alt: "The Shop's homepage: the demo-store banner, the header with Products, Collections, Search and Cart, and the headline “Everyday goods, checked out on Shopify.” above two buttons.",
  },
  {
    name: "shop-product",
    file: "shop-product.webp",
    alt: "The Knitted Beanie's page in the Shop: a large photo of the mustard beanie with thumbnails for its three colours, the Colour buttons with Mustard picked, a quantity box, Add to cart and the description.",
  },
  {
    name: "shop-collection",
    file: "shop-collection.webp",
    alt: "The Apparel collection in the Shop's dark theme: breadcrumbs, the sort menu and four product cards, one of them a hoodie on sale at £58, down from £68.",
  },
] as const;

export type MediaName = (typeof seedMedia)[number]["name"];
export type MediaRef = { $media: MediaName };

export const media = (name: MediaName): MediaRef => ({ $media: name });

/** Where the seed's image files are (the working directory is the app's root, also in Docker). */
export const seedMediaPath = (file: string) => path.resolve(process.cwd(), "seed-media", file);
