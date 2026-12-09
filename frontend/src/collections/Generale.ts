import type { GlobalConfig } from "payload";
import { revalidateTag } from "next/cache";

/** Cache tag of this global's data on the public site (`getGeneralInfo()` in `src/data/general-info.ts`). */
export const GENERAL_INFO_TAG = "general-info";

/** Longest description Google shows in full in search results. */
const DESCRIPTION_MAX_LENGTH = 160;

export const Generale: GlobalConfig = {
  slug: "general-info",
  label: "Info generali",
  admin: { group: "Anagrafica" },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        // Outside a Next.js request (migrations, seed scripts) there is no cache to revalidate.
        try {
          revalidateTag(GENERAL_INFO_TAG, "max");
        } catch {}
      },
    ],
  },
  fields: [
    {
      name: "identity",
      label: "Denominazione",
      type: "group",
      required: true,
      fields: [
        {
          name: "name",
          label: "Nome",
          type: "text",
          required: true,
          admin: {
            description: "Titolo del sito nei risultati di Google e nelle schede del browser.",
          },
        },
        { name: "fullName", label: "Nome completo", type: "text", required: true },
        { name: "legalName", label: "Ragione sociale", type: "text", required: true },
        { name: "piva", label: "Partita IVA", type: "text", required: true },
      ],
    },

    {
      name: "description",
      label: "Descrizione",
      type: "textarea",
      required: true,
      maxLength: DESCRIPTION_MAX_LENGTH,
      admin: {
        description: `Testo mostrato sotto il titolo nei risultati di Google e nelle anteprime social. Massimo ${DESCRIPTION_MAX_LENGTH} caratteri: oltre, Google lo taglia.`,
      },
    },

    {
      name: "levels",
      label: "Livelli scolastici",
      type: "array",
      required: true,
      fields: [
        {
          name: "level",
          label: "Livello scolastico",
          type: "text",
          localized: true,
          required: true,
        },
      ],
    },

    {
      name: "address",
      label: "Indirizzo",
      type: "group",
      required: true,
      fields: [
        { name: "street", label: "Via", type: "text", required: true },
        { name: "postalCode", label: "CAP", type: "text", required: true },
        { name: "city", label: "Città", type: "text", required: true },
        { name: "province", label: "Provincia (sigla)", type: "text", required: true },
        { name: "region", label: "Regione", type: "text", required: true },
        { name: "country", label: "Nazione (sigla)", type: "text", required: true },
      ],
    },

    {
      name: "openingHours",
      label: "Orari di apertura",
      type: "text",
      required: true,
      localized: true,
    },

    {
      name: "schoolCodes",
      label: "Codici meccanografici",
      type: "group",
      required: true,
      fields: [
        { name: "infanzia", label: "Scuola dell'infanzia", type: "text", required: true },
        { name: "primaria", label: "Scuola primaria", type: "text", required: true },
      ],
    },

    {
      name: "social",
      label: "Social media",
      type: "group",
      required: true,
      fields: [
        { name: "facebook", label: "Facebook", type: "text" },
        { name: "facebookHandle", label: "Nome utente Facebook", type: "text" },
        { name: "instagram", label: "Instagram", type: "text" },
        { name: "instagramHandle", label: "Nome utente Instagram", type: "text" },
      ],
    },
  ],
};
