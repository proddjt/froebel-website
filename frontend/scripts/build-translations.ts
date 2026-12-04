/**
 * Generates src/i18n/generated/<locale>.json from src/i18n/translations/<locale>.yml.
 *
 *   npm run build:translations              write the files
 *   npm run build:translations -- --check   fail if a file is out of date (CI)
 *
 * Italian (it.yml) is the reference. Another locale may lack some of its keys (they are only
 * listed as "not translated yet", and its generated JSON gets the Italian text), but it must
 * not have keys that it.yml doesn't, and each translation must use the same `{placeholders}`.
 * See docs/frontend.md § 8.
 */
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { format, resolveConfig } from "prettier";
import { parse } from "yaml";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_DIR = path.join(ROOT, "src/i18n/translations");
const TARGET_DIR = path.join(ROOT, "src/i18n/generated");
/** Must match LOCALES in src/i18n/config.ts. */
const LOCALES = ["it", "en", "es"];
const REFERENCE = "it";

type Messages = { [key: string]: string | Messages };

const rel = (p: string) => path.relative(ROOT, p).replaceAll("\\", "/");
const errors: string[] = [];
/** Keys of the reference locale not yet translated in another locale: allowed, only reported. */
const missing: string[] = [];
const fail = (where: string, message: string) => errors.push(`${where}: ${message}`);

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Valid key segment: no dots (they separate segments in t("a.b.c")). */
const KEY = /^[A-Za-z0-9_-]+$/;

/** Checks the shape and returns a flat map "a.b.c" → string. */
function flatten(file: string, value: unknown, prefix = "", out = new Map<string, string>()) {
  if (!isObject(value)) {
    fail(file, `${prefix || "root"} must be a map`);
    return out;
  }
  for (const [key, child] of Object.entries(value)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (!KEY.test(key)) fail(file, `invalid key "${fullKey}" (letters, digits, "_" and "-" only)`);
    if (typeof child === "string") out.set(fullKey, child);
    else if (isObject(child)) flatten(file, child, fullKey, out);
    else fail(file, `"${fullKey}" must be a string or a map (quote numbers and booleans)`);
  }
  return out;
}

const placeholders = (text: string) =>
  [...text.matchAll(/\{(\w+)\}/g)]
    .map((m) => m[1])
    .sort()
    .join(", ");

// ── Read and validate ───────────────────────────────────────────────────────

const ymlFiles = readdirSync(SOURCE_DIR).filter((f) => f.endsWith(".yml"));
for (const file of ymlFiles) {
  const locale = path.basename(file, ".yml");
  if (!LOCALES.includes(locale)) fail(file, `unknown locale (expected one of ${LOCALES})`);
}

const sources = new Map<string, Messages>();
const flat = new Map<string, Map<string, string>>();
for (const locale of LOCALES) {
  const file = path.join(SOURCE_DIR, `${locale}.yml`);
  let data: unknown;
  try {
    data = parse(readFileSync(file, "utf8")) ?? {};
  } catch (e) {
    fail(rel(file), (e as Error).message);
    continue;
  }
  sources.set(locale, data as Messages);
  flat.set(locale, flatten(rel(file), data));
}

const reference = flat.get(REFERENCE);
if (reference) {
  for (const [locale, messages] of flat) {
    if (locale === REFERENCE) continue;
    const where = `src/i18n/translations/${locale}.yml`;
    for (const [key, text] of reference) {
      const translated = messages.get(key);
      if (translated === undefined) missing.push(`${where}: "${key}"`);
      else if (placeholders(translated) !== placeholders(text)) {
        fail(
          where,
          `"${key}" uses placeholders {${placeholders(translated)}}, ${REFERENCE}.yml uses {${placeholders(text)}}`,
        );
      }
    }
    for (const key of messages.keys()) {
      if (!reference.has(key)) fail(where, `key "${key}" is not in ${REFERENCE}.yml`);
    }
  }
}

if (errors.length > 0) {
  console.error(
    `Translations have ${errors.length} error(s):\n${errors.map((e) => `  - ${e}`).join("\n")}`,
  );
  process.exit(1);
}

// ── Write or check ──────────────────────────────────────────────────────────

const check = process.argv.includes("--check");
let outdated = false;

if (missing.length > 0) {
  console.warn(
    `${missing.length} key(s) not translated yet (the site shows the ${REFERENCE}.yml text):\n` +
      missing.map((m) => `  - ${m}`).join("\n"),
  );
}

/** `messages` on top of `fallback`: keys missing from `messages` take the fallback's text. */
function withFallback(messages: Messages, fallback: Messages): Messages {
  const out: Messages = {};
  for (const [key, value] of Object.entries(fallback)) {
    const own = messages[key];
    if (typeof value === "string") out[key] = typeof own === "string" ? own : value;
    else out[key] = withFallback(isObject(own) ? (own as Messages) : {}, value);
  }
  return out;
}

const referenceSource = sources.get(REFERENCE)!;
for (const [locale, own] of sources) {
  const messages = locale === REFERENCE ? own : withFallback(own, referenceSource);
  const target = path.join(TARGET_DIR, `${locale}.json`);
  const prettierConfig = (await resolveConfig(target)) ?? {};
  const output = await format(JSON.stringify(messages), { ...prettierConfig, filepath: target });

  if (check) {
    let current = "";
    try {
      current = readFileSync(target, "utf8");
    } catch {}
    if (current !== output) {
      console.error(`${rel(target)} is out of date: run \`npm run build:translations\`.`);
      outdated = true;
    }
  } else {
    writeFileSync(target, output);
    console.log(`Wrote ${rel(target)}.`);
  }
}

// Generated files of locales that no longer exist.
for (const file of readdirSync(TARGET_DIR)) {
  if (!file.endsWith(".json") || sources.has(path.basename(file, ".json"))) continue;
  const target = path.join(TARGET_DIR, file);
  if (check) {
    console.error(`${rel(target)} has no source .yml: run \`npm run build:translations\`.`);
    outdated = true;
  } else {
    rmSync(target);
    console.log(`Removed ${rel(target)}.`);
  }
}

if (check) {
  if (outdated) process.exit(1);
  console.log("Translations are up to date.");
}
