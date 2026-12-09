"use client";
import { ActionIcon, Box, Flex, Image, Stack, Text, Title, Tooltip } from "@mantine/core";
import { FacebookIcon } from "../icons/FacebookIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import logo from "../../../../public/assets/logo-clean.png";
import NextImage from "next/image";
import { useTranslations } from "@/i18n/client";
import { GeneralInfo } from "@/payload-types";

export default function Footer({ info }: { info: GeneralInfo }) {
  const t = useTranslations();
  return (
    <Box bg="var(--mantine-primary-color-light)" py={30}>
      <Flex
        justify="center"
        align="center"
        direction={{ base: "column", md: "row" }}
        gap={{ base: 10, md: 40 }}
      >
        <Image
          component={NextImage}
          src={logo}
          alt=""
          sizes="180px"
          loading="eager"
          h={{ base: 52, md: 68 }}
          w="auto"
          fit="contain"
        />

        <Stack align="center" gap={5}>
          <Title order={6} fw="bold" size="sm" ta="center" c="var(--mantine-primary-color-7)">
            {info.identity.legalName}
          </Title>
          <Title order={6} fw="bold" size="sm" ta="center" c="var(--mantine-primary-color-7)">
            {t("components.footer.info.vat")} {info.identity.piva}
          </Title>
          <Stack gap={0} align="center">
            <Flex gap={2} c="var(--mantine-primary-color-filled)">
              <Text size="sm" fz="sm">
                {info.address.street}
              </Text>
            </Flex>
            <Flex c="var(--mantine-primary-color-7)" gap={3}>
              <Text size="sm" fz="sm">
                {info.address.city}
              </Text>
              <Text size="sm" fz="sm">
                ({info.address.province})
              </Text>
              <Text size="sm" fz="sm">
                {info.address.postalCode}
              </Text>
            </Flex>
          </Stack>
          <Flex gap="sm">
            <Tooltip label={info.social.facebookHandle}>
              <ActionIcon
                component="a"
                href={info.social.facebook || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("components.footer.social_buttons.ariaFacebook")}
                size="sm"
                radius="xl"
                bg="var(--mantine-color-blue-7)"
                c="var(--mantine-color-white)"
              >
                <FacebookIcon size={14} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label={info.social.instagramHandle}>
              <ActionIcon
                component="a"
                href={info.social.instagram || "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("components.footer.social_buttons.ariaInstagram")}
                size="sm"
                radius="xl"
                variant="gradient"
                gradient={{ from: "pink.6", to: "grape.6", deg: 45 }}
              >
                <InstagramIcon size={14} />
              </ActionIcon>
            </Tooltip>
          </Flex>
        </Stack>
      </Flex>
    </Box>
  );
}
