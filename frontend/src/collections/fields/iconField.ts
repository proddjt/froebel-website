// src/collections/fields/iconField.ts
import dynamicIconImports from "lucide-react/dynamicIconImports";
import type { TextField } from "payload";

type IconFieldOptions = Partial<Pick<TextField, "name" | "label" | "required">>;

export const iconField = ({
  name = "icon",
  label = "Icona",
  required = false,
}: IconFieldOptions = {}): TextField => ({
  name,
  label,
  required,
  type: "text",
  hasMany: false,
  validate: (value: string | null | undefined) =>
    !value || Object.hasOwn(dynamicIconImports, value) || "Icona non valida",
  admin: {
    components: {
      Field: "/components/payload/IconPickerField#IconPickerField",
    },
  },
});
