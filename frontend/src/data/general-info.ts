import { cacheLife, cacheTag } from "next/cache";

import { GENERAL_INFO_TAG } from "@/collections/Generale";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/config";

import { getPayloadGlobal } from "./actions/payload";

/**
 * School facts from the Payload `general-info` global (name, address, codes, social…).
 * Cached across requests and refreshed when an editor saves the global in /admin
 * (see the afterChange hook in `collections/Generale.ts`).
 *
 * The locale is a parameter, not read from the request, so this also works in `use cache`
 * scopes such as the root layout's `generateMetadata`.
 */
export async function getGeneralInfo(locale: Locale = DEFAULT_LOCALE) {
  "use cache";
  cacheTag(GENERAL_INFO_TAG);

  const result = await getPayloadGlobal({ slug: "general-info", locale });

  // Keep a CMS failure only briefly. Not "seconds": that is too short to prerender, and the
  // build would fail whenever the CMS is unreachable.
  if (result.error === null) cacheLife("max");
  else cacheLife("minutes");
  return result;
}
