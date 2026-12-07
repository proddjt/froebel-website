"use client";
import { Box, Container, Stack, Title } from "@mantine/core";
import { useTranslations } from "@/i18n/client";

export default function StructureHeader() {
  const t = useTranslations();
  return (
    <Box
      pos="relative"
      bg="linear-gradient(105deg, var(--mantine-color-orange-0) 0%, var(--mantine-color-body) 48%, var(--mantine-color-cyan-0) 100%)"
      style={{
        overflow: "hidden",
        borderBottom: "1px solid var(--mantine-color-gray-2)",
      }}
    >
      <Container size="xl" py={{ base: "xl", md: 48 }} pos="relative" style={{ zIndex: 1 }}>
        <Stack gap="sm" align="center">
          <Title order={2} ta="center" c="var(--mantine-color-cyan-9)">
            {t("pages.struttura.title")}
          </Title>
          <Box
            w={88}
            h={5}
            bdrs="xl"
            style={{
              background:
                "linear-gradient(90deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))",
            }}
          />
        </Stack>
      </Container>
    </Box>
  );
}
