/**
 * i18n settings shared by server and client code. See docs/frontend.md § 6 "Translations".
 *
 * The visitor's language is, in order:
 *  1. the one they picked on the site (saved in localStorage, mirrored in a cookie so the
 *     server can render in it);
 *  2. the browser's preferred languages (`Accept-Language` on the server,
 *     `navigator.languages` in the browser);
 *  3. DEFAULT_LOCALE.
 */

/** Supported locales. Keep in sync with scripts/build-translations.ts. */
export const LOCALES = ["it", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "it";

/** localStorage key holding the language the visitor picked: the source of truth. */
export const LOCALE_STORAGE_KEY = "froebel-locale";
/** Cookie mirroring LOCALE_STORAGE_KEY, read by the server. */
export const LOCALE_COOKIE = "froebel-locale";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** BCP 47 tags, for `<html lang>` and `Intl` formatters. */
export const LOCALE_TAGS: Record<Locale, string> = {
  it: "it-IT",
  en: "en-GB",
  es: "es-ES",
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** First supported locale in a list of language tags ("en-US", "es", …), by primary subtag. */
export function matchLocale(languages: readonly string[]): Locale | undefined {
  for (const language of languages) {
    const primary = language.trim().toLowerCase().split("-")[0];
    if (isLocale(primary)) return primary;
  }
  return undefined;
}

/** Language tags of an `Accept-Language` header, most preferred first. */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];
  return header
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const quality = q ? Number(q.slice(2)) : 1;
      return { tag: tag.trim(), quality: Number.isFinite(quality) ? quality : 0, index };
    })
    .filter(({ tag, quality }) => tag && tag !== "*" && quality > 0)
    .sort((a, b) => b.quality - a.quality || a.index - b.index)
    .map(({ tag }) => tag);
}
