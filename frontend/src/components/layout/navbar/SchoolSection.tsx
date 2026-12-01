import { Anchor, Avatar, Box, Group, Text } from "@mantine/core";
import NextLink from "next/link";
import { school } from "@/demo/content";
import logo from "@/../public/assets/logo.jpg";

export default function SchoolSection() {
  return (
    <Anchor component={NextLink} href="/home" underline="never" c="inherit">
      <Group gap="sm">
        <Avatar src={logo.src} size="lg" visibleFrom="md" />
        <Avatar src={logo.src} size="md" hiddenFrom="md" />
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
