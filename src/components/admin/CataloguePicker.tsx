"use client";

import { TextInput, useField } from "@payloadcms/ui";
import type { TextFieldClientProps } from "payload";
import { useEffect, useId, useRef, useState } from "react";

export type CatalogueKind = "products" | "collections";

type Item = { handle: string; title: string; image: string | null; detail: string };

const list: React.CSSProperties = {
  listStyle: "none",
  margin: "0.25rem 0 0",
  padding: "0.25rem",
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: "var(--style-radius-m)",
  background: "var(--theme-input-bg, var(--theme-elevation-0))",
  maxHeight: "18rem",
  overflowY: "auto",
};
const option: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  width: "100%",
  padding: "0.4rem 0.5rem",
  border: 0,
  borderRadius: "var(--style-radius-s)",
  background: "transparent",
  color: "inherit",
  textAlign: "left",
  cursor: "pointer",
  font: "inherit",
};
const muted: React.CSSProperties = { color: "var(--theme-elevation-500)", fontSize: "0.85em" };

/** A handle text field with suggestions from the Shop's catalogue (see CatalogueField). */
export default function CataloguePicker({
  field,
  path,
  kind,
  shopUrl,
}: {
  field: TextFieldClientProps["field"];
  path: string;
  kind: CatalogueKind;
  shopUrl?: string;
}) {
  const { value, setValue, showError } = useField<string>({ path });
  const [query, setQuery] = useState<string | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [offline, setOffline] = useState(!shopUrl);
  const [active, setActive] = useState(-1);
  const listId = useId();
  const blur = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Ask the Shop as the editor types (after a short pause); any failure leaves plain text.
  useEffect(() => {
    if (!shopUrl || query === null) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const url = new URL("/api/catalogue", shopUrl);
        url.search = new URLSearchParams({ kind, q: query }).toString();
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(String(res.status));
        const json = (await res.json()) as { items?: Item[] };
        setItems(Array.isArray(json.items) ? json.items.slice(0, 20) : []);
        setActive(-1);
        setOffline(false);
      } catch (error) {
        if (!controller.signal.aborted) {
          setItems([]);
          setOffline(true);
        }
        void error;
      }
    }, 200);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [shopUrl, kind, query]);

  const pick = (item: Item) => {
    setValue(item.handle);
    setQuery(null);
    setItems([]);
  };
  const open = query !== null && items.length > 0;
  const noun = kind === "products" ? "product" : "collection";

  return (
    <div className="field-type text">
      <TextInput
        path={path}
        label={field.label}
        required={field.required}
        readOnly={field.admin?.readOnly}
        showError={showError}
        value={value ?? ""}
        placeholder={
          offline ? `The ${noun}'s handle` : `Search the shop's ${noun}s, or type a handle`
        }
        description={
          offline
            ? `The ${noun}'s Shopify handle (the end of its address). The shop couldn't be reached for suggestions.`
            : `Pick from the shop's ${noun}s, or type a handle.`
        }
        htmlAttributes={{ autoComplete: "off" }}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setValue(event.target.value);
          setQuery(event.target.value);
        }}
        onKeyDown={(event) => {
          if (!open) {
            if (event.key === "ArrowDown") setQuery(value ?? "");
            return;
          }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            setActive((i) => (i + step + items.length) % items.length);
          } else if (event.key === "Enter" && active >= 0) {
            event.preventDefault();
            pick(items[active]);
          } else if (event.key === "Escape") {
            setQuery(null);
          }
        }}
        BeforeInput={null}
        AfterInput={
          <div
            onFocus={() => clearTimeout(blur.current)}
            onBlur={() => (blur.current = setTimeout(() => setQuery(null), 150))}
          >
            {open && (
              <ul id={listId} role="listbox" aria-label={`Matching ${noun}s`} style={list}>
                {items.map((item, i) => (
                  <li key={item.handle} role="option" aria-selected={i === active}>
                    <button
                      type="button"
                      style={{
                        ...option,
                        background: i === active ? "var(--theme-elevation-100)" : "transparent",
                      }}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => pick(item)}
                    >
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element -- a Shopify CDN thumbnail
                        <img
                          src={item.image}
                          alt=""
                          width={36}
                          height={36}
                          style={{ objectFit: "cover", borderRadius: 4 }}
                        />
                      ) : (
                        <span style={{ width: 36, height: 36 }} />
                      )}
                      <span style={{ display: "grid" }}>
                        <span>{item.title}</span>
                        <span style={muted}>
                          {item.handle}
                          {item.detail ? ` · ${item.detail}` : ""}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        }
      />
    </div>
  );
}
