import logo from "@/../public/assets/logo-clean.png";
import { getTranslations } from "@/i18n/server";
import type { GeneralInfo } from "@/payload-types";
import { Box, Divider, Group, Image, Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { Clock, MapPin } from "lucide-react";
import NextImage from "next/image";

type SchoolInfoProps = {
  info: GeneralInfo;
};

export default async function SchoolInfo({ info }: SchoolInfoProps) {
  const t = await getTranslations();

  return (
    <Paper withBorder shadow="sm" radius="lg" p={{ base: "lg", md: "xl" }}>
      <Stack gap="lg" h="100%" justify="center">
        <Stack align="center" gap="md">
          <Image component={NextImage} src={logo} alt="" h={90} w="auto" fit="contain" />
          {/* QUA CI DEVE ANDARE APPDIVIDER INVECE DI BOX */}
          <Box
            w={42}
            h={3}
            bdrs="xl"
            style={{
              flexShrink: 0,
              background:
                "linear-gradient(90deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))",
            }}
          />
          <Title fz={{ base: "h5", md: "h3" }} c="var(--mantine-primary-color-9)">
            {info.identity.fullName}
          </Title>
        </Stack>

        <Divider />

        <Stack gap="md">
          <Group wrap="nowrap" align="flex-start" gap="md">
            <ThemeIcon
              variant="light"
              color="var(--mantine-primary-color-filled)"
              size="xl"
              radius="md"
            >
              <MapPin size={20} aria-hidden />
            </ThemeIcon>
            <Box>
              <Text fz="xs" fw={700} tt="uppercase" c="dimmed">
                {t("pages.dove_siamo.address_label")}
              </Text>
              <Text fw={600} c="var(--mantine-primary-color-9)">
                {info.address.street}
              </Text>
              <Text fz="sm" c="dimmed">
                {info.address.postalCode} {info.address.city} ({info.address.province})
              </Text>
            </Box>
          </Group>

          {info.openingHours && (
            <Group wrap="nowrap" align="flex-start" gap="md">
              <ThemeIcon variant="light" color="orange" size="xl" radius="md">
                <Clock size={20} aria-hidden />
              </ThemeIcon>
              <Box>
                <Text fz="xs" fw={700} tt="uppercase" c="dimmed">
                  {t("pages.dove_siamo.hours_label")}
                </Text>
                <Text fw={500} fz="sm">
                  {info.openingHours}
                </Text>
              </Box>
            </Group>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
