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
      mih={40}
      px={10}
      gap={10}
      align="center"
      bg="color-mix(in srgb, var(--mantine-primary-color-filled) 8%, transparent)"
      bdrs="md"
    >
      <Icon
        size={ICON_SIZE}
        strokeWidth={1.5}
        color="var(--mantine-primary-color-7)"
        style={{ flexShrink: 0 }}
      />
      <Box flex={1} ta="center" fz="sm">
        {children}
      </Box>
      <Box w={ICON_SIZE} style={{ flexShrink: 0 }} />
    </Flex>
  );
}
