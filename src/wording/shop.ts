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

export const BADGES: Wording[] = [
  ["new", "New"],
  ["bestseller", "Bestseller"],
  ["limited", "Limited edition"],
  ["save", "Save {percent}%"],
  ["colours", "{count} colours", "Beside the colour swatches on product cards."],
  ["lowStock", "Only {count} left", "On a product card when 5 or fewer are left."],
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

/** Shared by the products and search blocks. */
const PAGINATION: Wording[] = [
  ["showing", "Showing {from}–{to} of {count}"],
  ["pagination", "Pages", "The page links' name for screen readers."],
  ["previous", "Previous"],
  ["next", "Next"],
  ["pageOf", "Page {page} of {pages}"],
];

export const PRODUCTS: Wording[] = [
  ["noProducts", "No products yet. Run npm run seed to add the sample catalogue."],
  ...PAGINATION,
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
  ["specsTitle", "Tech specs"],
  ["features", "Features", "The feature list's name for screen readers."],
  ["lowStock", "Only {count} left"],
  ["inStock", "In stock"],
  ["breadcrumb", "Breadcrumb", "The breadcrumb trail's name for screen readers."],
];

export const SEARCH: Wording[] = [
  ["label", "Search products", "The search box's name for screen readers."],
  ["placeholder", "Speakers, headphones, mugs…"],
  ["button", "Search"],
  ["resultsOne", "{count} result for “{search}”"],
  ["resultsMany", "{count} results for “{search}”"],
  ["noMatchesTitle", "No matches"],
  ["noMatchesBody", "Try fewer filters or a shorter word."],
  ["resultsAll", "{count} products", "Above the results when nothing has been searched for."],
  ["filters", "Filters"],
  ["showFilters", "Filter", "The button that opens the filters on small screens."],
  ["category", "Category"],
  ["features", "Features"],
  ["brand", "Brand"],
  ["price", "Price"],
  ["availability", "Availability"],
  ["inStockOnly", "In stock only"],
  ["priceUnder", "Under {max}"],
  ["priceBetween", "{min} to {max}"],
  ["priceOver", "{min} and over"],
  ["apply", "Apply filters", "Shown only when JavaScript is off."],
  ["clearAll", "Clear all"],
  ["removeFilter", "Remove filter: {filter}", "Read out by screen readers."],
  ["activeFilters", "Active filters", "Read out by screen readers."],
  ...PAGINATION,
  ["suggestions", "Suggestions", "The suggestions list's name for screen readers."],
  ["suggestedProducts", "Products"],
  ["suggestedCollections", "Collections"],
  ["seeAll", "See all results for “{search}”"],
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
