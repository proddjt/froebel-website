"use client";

import { useRouter } from "next/navigation";
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_STORAGE_KEY,
  LOCALE_TAGS,
  isLocale,
  matchLocale,
  type Locale,
} from "./config";
import { createTranslator, loadMessages, type Messages, type Translator } from "./messages";

/**
 * Client-side i18n, for Client Components under <I18nProvider> (the public layout).
 *
 * ```tsx
 * const t = useTranslations();
 * const { locale, setLocale } = useLocale();
 * ```
 */

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translator;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nState = { locale: Locale; messages: Messages };

export function I18nProvider({
  locale: serverLocale,
  messages: serverMessages,
  children,
}: I18nState & { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<I18nState>({
    locale: serverLocale,
    messages: serverMessages,
  });

  // The server rendered a new locale (e.g. after router.refresh()): follow it.
  const [prevServerLocale, setPrevServerLocale] = useState(serverLocale);
  if (serverLocale !== prevServerLocale) {
    setPrevServerLocale(serverLocale);
    setState({ locale: serverLocale, messages: serverMessages });
  }

  // Only the latest switch applies if several overlap.
  const switchId = useRef(0);
  const switchTo = useCallback(
    async (locale: Locale) => {
      const id = ++switchId.current;
      const messages = await loadMessages(locale);
      if (id !== switchId.current) return;
      setState({ locale, messages });
      // Re-render Server Components (getTranslations) in the new locale.
      router.refresh();
    },
    [router],
  );

  const setLocale = useCallback(
    (locale: Locale) => {
      saveLocale(locale);
      void switchTo(locale);
    },
    [switchTo],
  );

  // On load, the localStorage choice wins; the cookie is only its copy for the server.
  useEffect(() => {
    const saved = readSavedLocale();
    // Storage disabled: the cookie alone keeps the choice, and the server already used it.
    if (saved === null) return;
    const cookie = readCookie(LOCALE_COOKIE);
    let wanted: Locale;
    if (saved) {
      if (cookie !== saved) writeLocaleCookie(saved);
      wanted = saved;
    } else {
      // No choice saved (or localStorage was cleared): follow the browser's languages.
      if (cookie !== undefined) deleteCookie(LOCALE_COOKIE);
      wanted = matchLocale(navigator.languages ?? [navigator.language]) ?? DEFAULT_LOCALE;
    }
    if (wanted !== serverLocale) void switchTo(wanted);
    // Run once, with the locale the page was first rendered in.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The root layout is shared with the staff area and renders lang="it".
  useEffect(() => {
    document.documentElement.lang = LOCALE_TAGS[state.locale];
  }, [state.locale]);

  const value = useMemo<I18nContextValue>(
    () => ({ locale: state.locale, setLocale, t: createTranslator(state.messages) }),
    [state, setLocale],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}

function useI18n(): I18nContextValue {
  const context = use(I18nContext);
  if (!context) throw new Error("useTranslations/useLocale must be used inside <I18nProvider>");
  return context;
}

/** `t(key, params?)` in the current locale. */
export function useTranslations(): Translator {
  return useI18n().t;
}

/** Current locale, the supported ones, and `setLocale()` (saved in localStorage). */
export function useLocale() {
  const { locale, setLocale } = useI18n();
  return { locale, locales: LOCALES, setLocale };
}

// ── Persistence ─────────────────────────────────────────────────────────────

/** The saved choice; `null` when localStorage can't be used. */
function readSavedLocale(): Locale | undefined | null {
  try {
    const value = localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(value) ? value : undefined;
  } catch {
    return null;
  }
}

function saveLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // storage disabled: the cookie still keeps the choice
  }
  writeLocaleCookie(locale);
}

function writeLocaleCookie(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

function readCookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; max-age=0; samesite=lax`;
}
