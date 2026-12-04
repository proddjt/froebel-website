import { cookies, headers } from "next/headers";
import { cache } from "react";

import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  matchLocale,
  parseAcceptLanguage,
  type Locale,
} from "./config";
import { createTranslator, loadMessages, type Translator } from "./messages";

/**
 * Server-side i18n, for Server Components, Server Actions and route handlers.
 *
 * These read the request (cookie / Accept-Language), so with `cacheComponents` the component
 * calling them must sit inside <Suspense> (the public layout already wraps its pages in one).
 */

/** The visitor's locale: the cookie set when they picked one, else their browser's languages. */
export const getLocale = cache(async (): Promise<Locale> => {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;
  const acceptLanguage = (await headers()).get("accept-language");
  return matchLocale(parseAcceptLanguage(acceptLanguage)) ?? DEFAULT_LOCALE;
});

/** The messages of the visitor's locale (or of `locale`). */
export const getMessages = cache(async (locale?: Locale) =>
  loadMessages(locale ?? (await getLocale())),
);

/**
 * `t` for the visitor's locale (or for `locale`).
 *
 * ```tsx
 * const t = await getTranslations();
 * return <h1>{t("home.title")}</h1>;
 * ```
 */
export async function getTranslations(locale?: Locale): Promise<Translator> {
  return createTranslator(await getMessages(locale));
}
