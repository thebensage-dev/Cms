import type { ArrayField, Field, TextField } from "payload";
import { text } from "@/fields/common";
import { iconField } from "@/fields/icon";

// Field helpers several blocks use.

/** Names an array's rows after their first text field (see components/admin/RowLabel). */

export const rowLabel = { components: { RowLabel: "@/components/admin/RowLabel" } } as const;

/** Small steps with an icon in a row (FlowSteps). */
export function flowSteps(name: string, label?: string): ArrayField {
  return {
    name,
    label,
    type: "array",
    required: true,
    admin: { initCollapsed: true, ...rowLabel },
    fields: [
      iconField(),
      {
        type: "row",
        fields: [
          text("title", { required: true, admin: { width: "50%" } }),
          text("detail", { required: true, admin: { width: "50%" } }),
        ],
      },
    ],
  };
}

export const pagesField = (name = "pages", label?: string): Field => ({
  name,
  label,
  type: "relationship",
  relationTo: "pages",
  hasMany: true,
  required: true,
  admin: {
    description: "Shown as cards with each page's card label, summary and icon (its Card tab).",
  },
});

/**
 * A Shopify product or collection handle, with suggestions from the Shop's catalogue in the
 * admin (components/admin/CatalogueField); plain text when the Shop can't be reached.
 */
export function catalogueHandle(
  name: string,
  kind: "products" | "collections",
  overrides: Partial<TextField> = {},
): TextField {
  return text(name, {
    ...overrides,
    custom: { ...overrides.custom, catalogue: kind },
    admin: {
      ...overrides.admin,
      components: { Field: "@/components/admin/CatalogueField" },
    },
  });
}

/** A list of picked Shopify handles, in order. */
export function catalogueList(
  name: string,
  kind: "products" | "collections",
  overrides: Partial<ArrayField> = {},
): ArrayField {
  return {
    name,
    type: "array",
    ...overrides,
    admin: { initCollapsed: false, ...rowLabel, ...overrides.admin },
    fields: [catalogueHandle("handle", kind, { required: true })],
  } as ArrayField;
}
