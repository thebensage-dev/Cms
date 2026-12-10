// Writes src/types.ts from the CMS's types (src/payload-types.ts, written by `npm run generate` in the
// repo root from the Payload config), so the client's types always match the collections and blocks.
// Only what the sites read is kept: the content collections (Config's collections, minus Payload's
// own `payload-*` ones), every block interface (`…Block`), and the types the client's own code
// imports, plus everything those refer to. Payload's internals (Config, the `…Select` shapes, auth
// operations, preferences, migrations, the time zone list) are left out. New collections and blocks
// come through on their own.
// `--check` only compares, and fails when the committed file is out of date (CI runs it).
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { format, resolveConfig } from "prettier";
import ts from "typescript";

const check = process.argv.includes("--check");
const source = readFileSync(new URL("../../../src/payload-types.ts", import.meta.url), "utf8");
const file = ts.createSourceFile("payload-types.ts", source, ts.ScriptTarget.Latest, true);

// Every top-level type, by name.
const decls = new Map();
for (const node of file.statements) {
  if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
    decls.set(node.name.text, node);
  }
}

// The roots.
const roots = new Set();
const config = decls.get("Config");
const collections = config?.members.find((m) => m.name?.getText(file) === "collections");
for (const member of collections?.type?.members ?? []) {
  const key = member.name.getText(file).replace(/^["']|["']$/g, "");
  if (!key.startsWith("payload-")) roots.add(member.type.getText(file));
}
for (const name of decls.keys()) if (name.endsWith("Block")) roots.add(name);
// What the client's own code imports from ./types.ts.
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(new URL(`${entry.name}/`, dir))
      : /\.tsx?$/.test(entry.name) && entry.name !== "types.ts"
        ? [new URL(entry.name, dir)]
        : [],
  );
for (const url of walk(new URL("../src/", import.meta.url))) {
  const text = readFileSync(url, "utf8");
  for (const match of text.matchAll(/import type \{([^}]*)\} from "(?:\.\.?\/)+types\.ts"/g)) {
    for (const part of match[1].split(",")) {
      const name = part.trim().split(/\s+as\s+/)[0];
      if (name) roots.add(name);
    }
  }
}
for (const name of roots) {
  if (!decls.has(name)) throw new Error(`generate: ${name} isn't in src/payload-types.ts`);
}

// Follow references from the roots.
const keep = new Set();
const queue = [...roots];
while (queue.length) {
  const name = queue.pop();
  if (keep.has(name)) continue;
  keep.add(name);
  const visit = (node) => {
    if (ts.isTypeReferenceNode(node) && ts.isIdentifier(node.typeName)) {
      const ref = node.typeName.text;
      if (decls.has(ref) && !keep.has(ref)) queue.push(ref);
    }
    ts.forEachChild(node, visit);
  };
  visit(decls.get(name));
}

// Payload's notes that a type is part of `Config` (which isn't kept) are dropped.
const NOTE = String.raw`\* This interface was referenced by \`Config\`'s JSON-Schema\n\s*\* via the \`definition\` "[^"]*"\.`;
const withoutConfigNotes = (text) =>
  text
    .replace(new RegExp(String.raw`/\*\*\s*` + NOTE + String.raw`\s*\*/\s*`, "g"), "")
    .replace(new RegExp(String.raw`\n\s*\*\s*\n\s*` + NOTE, "g"), "");

// Kept in Payload's order, with their doc comments.
const parts = [];
for (const node of file.statements) {
  const isType = ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node);
  if (isType && keep.has(node.name.text)) {
    parts.push(withoutConfigNotes(source.slice(node.getFullStart(), node.end).trim()));
  }
}

const header =
  "// Generated from the CMS's src/payload-types.ts by `npm run generate` (scripts/generate.mjs keeps\n" +
  "// only the types the sites read). Don't edit: change the Payload config, run `npm run generate`\n" +
  "// in the repo root, then here.\n\n";
const target = new URL("../src/types.ts", import.meta.url);
// Formatted as the repo formats it, so `npm run format:check` agrees with `--check` here.
const content = await format(header + parts.join("\n\n") + "\n", {
  ...(await resolveConfig(target)),
  parser: "typescript",
});

if (check) {
  let current = "";
  try {
    current = readFileSync(target, "utf8");
  } catch {}
  if (current !== content) {
    console.error("src/types.ts is out of date: run `npm run generate` and commit it.");
    process.exit(1);
  }
} else {
  writeFileSync(target, content);
  console.log(`Wrote src/types.ts (${keep.size} of ${decls.size} types)`);
}
