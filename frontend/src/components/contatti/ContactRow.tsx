import { Box, Flex } from "@mantine/core";
import { LucideIcon } from "lucide-react";

const ICON_SIZE = 18;

export default function ContactRow({
  Icon,
  children,
}: {
  Icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <Flex
      mih={44}
      px="md"
      py="xs"
      gap="sm"
      align="center"
      bg="var(--mantine-color-cyan-0)"
      bdrs="md"
      style={{ border: "1px solid var(--mantine-color-cyan-1)" }}
    >
      <Icon
        size={ICON_SIZE}
        strokeWidth={1.75}
        color="var(--mantine-color-cyan-7)"
        style={{ flexShrink: 0 }}
        aria-hidden
      />
      <Box flex={1} fz="sm" style={{ minWidth: 0, overflowWrap: "anywhere" }}>
        {children}
      </Box>
    </Flex>
  );
}
