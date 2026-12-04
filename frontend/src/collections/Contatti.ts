import type { CollectionConfig } from "payload";
import { iconField } from "./fields/iconField";

export const Contatti: CollectionConfig = {
  slug: "contatti",
  labels: { singular: "Contatto", plural: "Contatti" },
  access: {
    read: () => true,
  },
  fields: [
    { name: "Nome contatto", type: "text", required: true, localized: true },
    { name: "Sottotitolo contatto", type: "text", localized: true },
    { name: "Informazioni aggiuntive contatto", type: "textarea", localized: true },
    iconField({ name: "Icona contatto", label: "Icona contatto", required: true }),
    { name: "Email contatto", type: "email", required: true },
    { name: "Pec contatto", type: "email" },
    { name: "Telefono contatto", type: "text" },
  ],
};
