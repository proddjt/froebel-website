"use server";

import configPromise from "@payload-config";
import { unstable_rethrow } from "next/navigation";
import { getPayload } from "payload";

import { getLocale } from "@/i18n/server";

/** All contacts from the Payload `contatti` collection, in the visitor's locale (oldest first). */
export const getContatti = async () => {
  const locale = await getLocale();

  try {
    const payload = await getPayload({ config: configPromise });

    const { docs } = await payload.find({
      collection: "contatti",
      locale,
      sort: "createdAt",
      pagination: false,
      depth: 0,
    });

    return { data: docs, error: null };
  } catch (error) {
    // Let Next.js's own control-flow errors (prerender bail-outs, redirects, …) through.
    unstable_rethrow(error);
    const message = error instanceof Error ? error.message : String(error);
    return { data: null, error: `Errore dal CMS: ${message}` };
  }
};
