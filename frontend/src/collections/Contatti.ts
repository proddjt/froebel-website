import type { CollectionConfig } from "payload";
import { iconField } from "./fields/iconField";

export const Contatti: CollectionConfig = {
  slug: "contatti",
  labels: { singular: "Contatto", plural: "Contatti" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "pec", "phone"],
    group: "Anagrafica",
  },
  orderable: true,
  access: {
    read: () => true,
  },
  fields: [
    { name: "name", label: "Nome contatto", type: "text", required: true, localized: true },
    { name: "subtitle", label: "Sottotitolo contatto", type: "text", localized: true },
    {
      name: "additionalInfo",
      label: "Informazioni aggiuntive contatto",
      type: "textarea",
      localized: true,
    },
    iconField({ name: "icon", label: "Icona contatto", required: true }),
    { name: "email", label: "Email contatto", type: "email", required: true },
    { name: "pec", label: "Pec contatto", type: "email" },
    { name: "phone", label: "Telefono contatto", type: "text" },
  ],
};
