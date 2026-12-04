import type { GlobalConfig } from "payload";

export const Generale: GlobalConfig = {
  slug: "general-info",
  label: "Info generali",
  admin: { group: "Anagrafica" },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "name",
      label: "Denominazione",
      type: "group",
      required: true,
      fields: [
        { name: "name", label: "Nome", type: "text", required: true },
        { name: "fullName", label: "Nome completo", type: "text", required: true },
        { name: "legalName", label: "Ragione sociale", type: "text", required: true },
        { name: "url", label: "URL sito web", type: "text", required: true },
      ],
    },

    { name: "description", label: "Descrizione", type: "textarea", required: true },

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
      name: "opneningHours",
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
        { name: "instagram", label: "Instagram", type: "text" },
      ],
    },
  ],
};
