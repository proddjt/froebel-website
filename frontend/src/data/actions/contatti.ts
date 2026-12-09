"use server";

import { getPayloadData } from "./payload";

/** All contacts from the Payload `contatti` collection, in the visitor's locale (oldest first). */
export const getContatti = async () => {
  const { data, error } = await getPayloadData({ collection: "contatti", sort: "_order" });

  if (error !== null) return { data: null, error };

  return { data: data.docs, error: null };
};
