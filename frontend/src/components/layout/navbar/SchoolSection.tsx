import { Anchor, Avatar, Box, Group, Text } from "@mantine/core";
import NextLink from "next/link";
import { school } from "@/demo/content";
import logo from "@/../public/assets/logo.jpg";

export default function SchoolSection() {
  return (
    // On mobile only the logo is shown: the link needs a name of its own.
    <Anchor
      component={NextLink}
      href="/home"
      underline="never"
      c="inherit"
      aria-label={`${school.name}: vai al sito`}
      w="fit-content"
    >
      <Group gap="sm" wrap="nowrap">
        <Avatar src={logo.src} alt="" size="lg" visibleFrom="md" />
        <Avatar src={logo.src} alt="" size="md" hiddenFrom="md" />
        <Box style={{ lineHeight: 1.1 }} visibleFrom="md">
          <Text fw={800}>{school.name}</Text>
          <Text size="xs" c="dimmed">
            {school.tagline}
          </Text>
        </Box>
      </Group>
    </Anchor>
  );
}
