import type { TextFieldServerComponent } from "payload";
import { siteAddress } from "@/collections/Sites";
import CataloguePicker, { type CatalogueKind } from "./CataloguePicker";

/**
 * A Shopify handle, picked from the Shop's catalogue: the Shop's `GET /api/catalogue` is asked from
 * the browser (it allows this CMS's origin), at the shop site's address on SITES_URL. Without that
 * address, or when the Shop can't be reached, it's a plain text field.
 */
const CatalogueField: TextFieldServerComponent = async ({ clientField, field, path, payload }) => {
  const kind = (field.custom?.catalogue ?? "products") as CatalogueKind;
  const shop = await payload
    .find({
      collection: "sites",
      where: { slug: { equals: "shop" } },
      depth: 0,
      limit: 1,
      select: { subdomain: true },
    })
    .then((found) => found.docs[0])
    .catch(() => undefined);
  return (
    <CataloguePicker
      field={clientField}
      path={path ?? clientField.name}
      kind={kind}
      shopUrl={shop ? siteAddress(shop) : undefined}
    />
  );
};

export default CatalogueField;
