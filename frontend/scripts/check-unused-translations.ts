/**
 * Fails if a translation key in src/i18n/translations/it.yml is not used anywhere in src/.
 *
 *   npm run check:translations
 *
 * A key counts as used when a string literal in the code is exactly that key ("home.title",
 * 'home.title' or `home.title`; comments don't count), or when a template literal builds it
 * from a prefix:
 * t(`common.languages.${locale}`) uses every key under "common.languages.".
 * For keys computed in other ways, mark them as used with a comment (one or more t() per line):
 *
 *   // i18n-use-comment t("common.languages.it") t("common.languages.en")
 *
 * A key named in such a comment but missing from it.yml is an error too.
 * Italian is the reference locale: the other locales can't have keys it doesn't have
 * (build-translations.ts). See docs/frontend.md § 8.
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { parse } from "yaml";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "src");
const REFERENCE = path.join(SRC, "i18n/translations/it.yml");
/** Not searched: the translations themselves and generated files. */
const SKIP = [path.join(SRC, "i18n/generated"), path.join(SRC, "i18n/translations")];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

type Messages = { [key: string]: string | Messages };

function keysOf(messages: Messages, prefix = ""): string[] {
  return Object.entries(messages).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [fullKey] : keysOf(value, fullKey);
  });
}

function sourceFiles(dir: string): string[] {
  if (SKIP.includes(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return EXTENSIONS.has(path.extname(entry.name)) ? [full] : [];
  });
}

const keys = keysOf((parse(readFileSync(REFERENCE, "utf8")) ?? {}) as Messages);

/** `// i18n-use-comment t("a.b") t("c.d")` (also in `/* … *\/` and `{/* … *\/}`). */
const USE_COMMENT = /(?:\/\/|\/\*)\s*i18n-use-comment\b([^\n]*)/g;
const T_CALL = /\bt\(\s*(["'`])([\w.-]+)\1\s*\)/g;

/** String literals in the code, and the static start of `prefix.${…}` template literals. */
const literals = new Set<string>();
const prefixes = new Set<string>();
/** Keys named in i18n-use-comment comments → where ("file:line"). */
const commented = new Map<string, string[]>();
for (const file of sourceFiles(SRC)) {
  const code = readFileSync(file, "utf8");
  for (const comment of code.matchAll(USE_COMMENT)) {
    const line = code.slice(0, comment.index).split("\n").length;
    const where = `${path.relative(ROOT, file).replaceAll("\\", "/")}:${line}`;
    for (const call of comment[1].matchAll(T_CALL)) {
      commented.set(call[2], [...(commented.get(call[2]) ?? []), where]);
    }
  }
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest);
  const visit = (node: ts.Node) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
      literals.add(node.text);
    } else if (ts.isTemplateExpression(node) && node.head.text) {
      prefixes.add(node.head.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

const unused = keys.filter(
  (key) =>
    !literals.has(key) &&
    !commented.has(key) &&
    ![...prefixes].some((prefix) => key.startsWith(prefix)),
);

// A comment naming a key that no longer exists would silently keep nothing in use.
const known = new Set(keys);
const unknown = [...commented].filter(([key]) => !known.has(key));
if (unknown.length > 0) {
  console.error(
    `${unknown.length} i18n-use-comment key(s) not in src/i18n/translations/it.yml:\n` +
      unknown.map(([key, where]) => `  - ${key} (${where.join(", ")})`).join("\n"),
  );
}

if (unused.length > 0) {
  console.error(
    `${unused.length} unused translation key(s) in src/i18n/translations/*.yml:\n` +
      unused.map((key) => `  - ${key}`).join("\n") +
      "\nUse them in the code or remove them from every locale, then run `npm run build:translations`.",
  );
  process.exit(1);
}
if (unknown.length > 0) process.exit(1);

console.log(`All ${keys.length} translation keys are used.`);
