"use client";
import { Children, type ReactNode } from "react";
import { useTranslations } from "@/i18n/client";
import { Button, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ChevronDown, ChevronUp } from "lucide-react";

type ExpandableListProps = {
  children: ReactNode;
  maxVisible?: number;
};

export default function ExpandableList({ children, maxVisible = 3 }: ExpandableListProps) {
  const t = useTranslations();
  const [open, { toggle }] = useDisclosure(false);
  const items = Children.toArray(children);
  const hasMore = items.length > maxVisible;
  const visibleItems = open ? items : items.slice(0, maxVisible);

  return (
    <Stack gap="md">
      {visibleItems}
      {hasMore ? (
        <Button
          w="100%"
          onClick={toggle}
          rightSection={
            open ? <ChevronUp size={16} aria-hidden /> : <ChevronDown size={16} aria-hidden />
          }
        >
          {open
            ? t("common.show_less")
            : t("common.show_more", { count: items.length - maxVisible })}
        </Button>
      ) : null}
    </Stack>
  );
}
