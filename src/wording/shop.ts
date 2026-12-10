import type { Wording } from "@/fields/common";

export const BANNER: Wording[] = [
  ["text", "Demo store: checkout runs in Shopify's test mode, so no real orders or payments."],
];

export const HEADER: Wording[] = [
  ["cartCount", "Cart ({count})", "{count} is the number of items."],
];

export const SORT: Wording[] = [
  ["label", "Sort by"],
  ["menu", "Sort products", "The menu's name for screen readers."],
  ["featured", "Featured"],
  ["newest", "Newest"],
  ["priceAsc", "Price: low to high"],
  ["priceDesc", "Price: high to low"],
  ["title", "A to Z"],
];

export const PRICE: Wording[] = [
  ["from", "From", "Before the lowest price when variants differ."],
  ["was", "Was", "Read out before a sale's old price."],
  ["soldOut", "Sold out", "The tag on a sold-out product's card."],
];

export const CART_MESSAGES: Wording[] = [
  ["added", "Added to your cart."],
  ["pickOption", "Pick an option first."],
  ["failed", "Something went wrong. Please try again."],
];

export const ERROR_PAGE: Wording[] = [
  ["eyebrow", "Something went wrong"],
  ["title", "The shop can't load right now"],
  ["body", "We couldn't reach the store. Please try again in a moment."],
  ["retry", "Try again"],
];

export const COLLECTIONS: Wording[] = [
  [
    "shopCollection",
    "Shop {title}",
    "The link on each card. {title} is the collection's name, in lower case.",
  ],
  ["allCollections", "All {count} collections", "Shown when the block shows only some."],
];

export const PRODUCTS: Wording[] = [
  ["noProducts", "No products yet. Run npm run seed to add the sample catalogue."],
];

export const COLLECTION: Wording[] = [
  ["eyebrow", "Collection · {count} products", "Above the collection's name."],
  ["empty", "Nothing in this collection yet."],
  ["breadcrumb", "Breadcrumb", "The breadcrumb trail's name for screen readers."],
];

export const PRODUCT: Wording[] = [
  ["quantity", "Quantity"],
  ["addToCart", "Add to cart"],
  ["adding", "Adding…"],
  ["soldOut", "Sold out"],
  ["unavailable", "Unavailable"],
  ["noCombination", "That combination isn't available."],
  ["viewCart", "View cart", "After “Added to your cart.”"],
  ["showPhoto", "Show photo {n} of {total}", "The gallery's thumbnails, read out."],
  ["relatedEyebrow", "More to see"],
  ["relatedTitle", "You might also like"],
  ["breadcrumb", "Breadcrumb", "The breadcrumb trail's name for screen readers."],
];

export const SEARCH: Wording[] = [
  ["label", "Search products", "The search box's name for screen readers."],
  ["placeholder", "Mugs, hoodies, notebooks…"],
  ["button", "Search"],
  ["resultsOne", "{count} result for “{search}”"],
  ["resultsMany", "{count} results for “{search}”"],
  ["noMatchesTitle", "No matches"],
  ["noMatchesBody", "Try a shorter word, or browse the collections."],
];

export const CART: Wording[] = [
  ["itemOne", "{count} item"],
  ["itemMany", "{count} items"],
  ["emptyTitle", "Your cart is empty"],
  ["emptyBody", "Products you add to your cart appear here."],
  ["startShopping", "Start shopping"],
  ["each", "{price} each"],
  ["quantity", "Quantity", "Read out beside each line's count."],
  ["oneFewer", "One fewer"],
  ["oneMore", "One more"],
  ["remove", "Remove {title}"],
  ["summary", "Summary"],
  ["items", "Items"],
  ["subtotal", "Subtotal"],
  ["shippingNote", "Shipping and taxes are worked out at checkout."],
  ["checkout", "Checkout"],
  ["testCard", "Test mode: pay with card number 1, any future expiry date and any security code."],
  ["breadcrumb", "Breadcrumb", "The breadcrumb trail's name for screen readers."],
];
