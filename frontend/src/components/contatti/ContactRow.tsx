import { Box, Flex } from "@mantine/core";
import { LucideIcon } from "lucide-react";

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
      bg="var(--mantine-primary-color-0)"
      bdrs="md"
    >
      <Icon
        size={18}
        strokeWidth={1.75}
        color="var(--mantine-primary-color-7)"
        style={{ flexShrink: 0 }}
        aria-hidden
      />
      <Box flex={1} fz="sm" style={{ minWidth: 0, overflowWrap: "anywhere" }}>
        {children}
      </Box>
    </Flex>
  );
}
