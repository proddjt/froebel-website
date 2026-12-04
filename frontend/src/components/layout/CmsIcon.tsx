import type { LucideProps } from "lucide-react";
import type { IconName } from "lucide-react/dynamic";
import dynamicIconImports from "lucide-react/dynamicIconImports";

export function isIconName(value: unknown): value is IconName {
  return typeof value === "string" && Object.hasOwn(dynamicIconImports, value);
}

export async function CmsIcon({ name, ...props }: { name?: string | null } & LucideProps) {
  if (!isIconName(name)) return null; // empty or no longer existing → render nothing
  const { default: Icon } = await dynamicIconImports[name]();
  return <Icon {...props} />;
}
