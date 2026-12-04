"use server";

import configPromise from "@payload-config";
import { unstable_rethrow } from "next/navigation";
import {
  getPayload,
  type CollectionSlug,
  type DataFromCollectionSlug,
  type FindOptions,
  type PaginatedDocs,
} from "payload";

import { getLocale } from "@/i18n/server";

/**
 * Options the caller must not choose. This is a Server Action, so the browser can call it
 * with any arguments: access control is always enforced as for an anonymous visitor.
 */
type LockedOption = "overrideAccess" | "showHiddenFields" | "user" | "req" | "context";

export type PayloadDataOptions<TSlug extends CollectionSlug> = { collection: TSlug } & Partial<
  Omit<FindOptions<TSlug, never>, "collection" | LockedOption>
>;

export type PayloadDataResult<TSlug extends CollectionSlug> =
  | { data: PaginatedDocs<DataFromCollectionSlug<TSlug>>; error: null }
  | { data: null; error: string };

/**
 * Reads documents from a Payload collection. Only `collection` is required; every other
 * `payload.find` option has a default below and can be overridden.
 *
 * ```ts
 * const { data, error } = await getPayloadData({ collection: "contatti" });
 * const { data } = await getPayloadData({ collection: "contatti", sort: "-createdAt", limit: 3 });
 * ```
 */
export async function getPayloadData<TSlug extends CollectionSlug>(
  options: PayloadDataOptions<TSlug>,
): Promise<PayloadDataResult<TSlug>> {
  const locale = options.locale ?? (await getLocale());

  try {
    const payload = await getPayload({ config: configPromise });

    const result = await payload.find({
      // Defaults, overridable by the caller.
      sort: "createdAt",
      pagination: false,
      depth: 0,
      ...options,
      locale,
      // Always enforced.
      overrideAccess: false,
      showHiddenFields: false,
    } as FindOptions<TSlug, never>);

    return { data: result as PaginatedDocs<DataFromCollectionSlug<TSlug>>, error: null };
  } catch (error) {
    // Let Next.js's own control-flow errors (prerender bail-outs, redirects, …) through.
    unstable_rethrow(error);
    const message = error instanceof Error ? error.message : String(error);
    return { data: null, error: `Errore dal CMS: ${message}` };
  }
}
