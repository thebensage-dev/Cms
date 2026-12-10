import { wordingDefaults } from "@/fields/common";
import { to } from "@/seed/refs";
import { COOKIES, FOOTER, HEADER_EXTRA } from "@/wording/interface";
import * as W from "@/wording/shop";
import type { SeedPage } from "@/seed/types";

const OWNER = "TheBensage";

export const shopSettings = {
  label: "Shop",
  name: "TheBensage Store",
  headline: "A sample store built on Shopify's Storefront API, part of TheBensage's portfolio.",
  interface: {
    header: wordingDefaults(HEADER_EXTRA),
    footer: wordingDefaults(FOOTER),
    cookies: {
      ...wordingDefaults(COOKIES),
      body: "This shop uses only essential cookies: one keeps your cart, one remembers your theme. Shopify's checkout sets its own.",
    },
  },
  shop: {
    banner: wordingDefaults(W.BANNER),
    header: wordingDefaults(W.HEADER),
    sort: wordingDefaults(W.SORT),
    price: wordingDefaults(W.PRICE),
    cartMessages: wordingDefaults(W.CART_MESSAGES),
    errorPage: wordingDefaults(W.ERROR_PAGE),
  },
  preview: {
    label: "You're previewing unpublished changes.",
    exit: "Back to the published site",
  },
  notFound: {
    eyebrow: "404",
    title: "We couldn't find that",
    body: "The product or page may have been removed, or the link is mistyped.",
    back: "See all products",
  },
  header: {
    nav: [
      { label: "Products", link: to.page("/products") },
      { label: "Collections", link: to.page("/collections") },
      { label: "Search", icon: "Search", link: to.page("/search") },
      { label: "Cart", link: to.page("/cart") },
    ],
  },
  footer: {
    tagline: `A demo of a headless Shopify storefront, part of ${OWNER}'s portfolio.`,
    owner: OWNER,
    groups: [
      {
        title: "Shop",
        links: [
          { label: "Overview", link: to.page("/") },
          { label: "All products", link: to.page("/products") },
          { label: "Collections", link: to.page("/collections") },
        ],
      },
      {
        title: `More from ${OWNER}`,
        links: [
          { label: "Portfolio", link: to.mainSite("/") },
          { label: "Source code", link: to.external("https://github.com/thebensage-dev/Shop") },
        ],
      },
    ],
    legal: [
      { label: "Privacy", link: to.mainSite("/privacy") },
      { label: "Cookies", link: to.mainSite("/privacy#cookies") },
      { label: "Terms", link: to.mainSite("/terms") },
    ],
  },
};

export const shopPages: SeedPage[] = [
  {
    path: "/",
    pageType: "home",
    title: "TheBensage Store",
    navLabel: "Home",
    meta: { title: "TheBensage Store" },
    layout: [
      {
        blockType: "shopHero",
        eyebrow: "Sample store · Shopify",
        headline: "Sound for every room,",
        highlight: "checked out on Shopify.",
        intro:
          "{name} is a demo: speakers, headphones and hi-fi, plus a little merch. Browse, fill a cart and pay with a test card. Products, carts and orders live in Shopify; this site is the shop window.",
        actions: [
          {
            label: "Shop everything",
            style: "primary",
            icon: "ArrowRight",
            iconPosition: "end",
            link: to.page("/products"),
          },
          { label: "Browse collections", style: "secondary", link: to.page("/collections") },
        ],
      },
      {
        blockType: "shopCollections",
        eyebrow: "Collections",
        title: "Start with a room",
        intro:
          "Speakers for the whole home, sound for the screen, and headphones for everywhere else.",
        collections: [{ handle: "audio" }, { handle: "home-cinema" }, { handle: "headphones" }],
        labels: wordingDefaults(W.COLLECTIONS),
      },
      {
        blockType: "shopProducts",
        eyebrow: "Featured",
        title: "Featured",
        intro: "A few favourites, picked in the CMS and priced live by Shopify.",
        source: "picked",
        products: [
          "living-room-set",
          "halo-one",
          "drift-portable-speaker",
          "contour-headphones",
          "stage-soundbar",
          "loop-earbuds",
          "grain-bookshelf-speakers",
          "hearth-turntable",
        ].map((handle) => ({ handle })),
        sortMenu: false,
        labels: wordingDefaults(W.PRODUCTS),
      },
    ],
  },
  {
    path: "/products",
    title: "All products",
    navLabel: "All products",
    intro: {
      eyebrow: "Catalogue",
      text: "{count} products: speakers, headphones and hi-fi, plus apparel, drinkware, desk and home.",
    },
    layout: [{ blockType: "shopProducts", sortMenu: true, labels: wordingDefaults(W.PRODUCTS) }],
  },
  {
    path: "/products/[handle]",
    parent: "/products",
    title: "Product",
    navLabel: "Product",
    inSitemap: false,
    layout: [{ blockType: "shopProduct", labels: wordingDefaults(W.PRODUCT) }],
  },
  {
    path: "/collections",
    title: "Collections",
    navLabel: "Collections",
    intro: {
      eyebrow: "Catalogue",
      text: "The catalogue, grouped the way the store owner set it up in Shopify.",
    },
    layout: [{ blockType: "shopCollections", labels: wordingDefaults(W.COLLECTIONS) }],
  },
  {
    path: "/collections/[handle]",
    parent: "/collections",
    title: "Collection",
    navLabel: "Collection",
    inSitemap: false,
    layout: [{ blockType: "shopCollection", labels: wordingDefaults(W.COLLECTION) }],
  },
  {
    path: "/search",
    title: "Shop all",
    navLabel: "Shop all",
    meta: { title: "Shop all" },
    intro: {
      eyebrow: "Catalogue",
      text: "Every product in one place. Search by name, or narrow it down by category, features, price and availability.",
    },
    layout: [{ blockType: "shopSearch", labels: wordingDefaults(W.SEARCH) }],
  },
  {
    path: "/cart",
    title: "Cart",
    navLabel: "Cart",
    inSitemap: false,
    layout: [
      {
        blockType: "shopCart",
        eyebrow: "Cart",
        title: "Your cart",
        intro: "{items}, ready for Shopify's test checkout.",
        labels: wordingDefaults(W.CART),
      },
    ],
  },
];
