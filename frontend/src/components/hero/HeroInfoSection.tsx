"use client";
import { useTranslations } from "@/i18n/client";
import { Box, Button, Flex, Image, Stack, Text, Title } from "@mantine/core";
import { Globe } from "lucide-react";
import NextImage from "next/image";
import logo from "@/../public/assets/logo-clean.png";
import HeroPills from "./HeroPills";

export default function HeroInfoSection() {
  const t = useTranslations();
  return (
    <>
      <Stack justify="center" align="start">
        <Flex align="center" gap="sm">
          <Image component={NextImage} src={logo} alt="" h={48} w="auto" fit="contain" />
          <Box
            w={3}
            h={40}
            bdrs="xl"
            style={{
              background:
                "linear-gradient(180deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))",
            }}
          />
          <Stack gap={2}>
            <Text fw={800} fz="lg" lh={1.1} c="var(--mantine-color-cyan-9)">
              {t("pages.home.hero.title")}
            </Text>
            <Flex align="center" gap={5} c="var(--mantine-color-red-6)">
              <Globe size={13} aria-hidden />
              <Text fz="xs" fw={700} tt="uppercase" lts={1.4} lh={1}>
                {t("pages.home.hero.multi")}
              </Text>
            </Flex>
          </Stack>
        </Flex>
        <Title ta="start" c="var(--mantine-color-cyan-9)">
          {t("pages.home.hero.growing")}
        </Title>
        <Text w="75%" c="dimmed">
          {t("pages.home.hero.phrase")}
        </Text>
        <Flex justify="center" align="center" gap={5}>
          <Button>{t("pages.home.hero.book")}</Button>
          <Button variant="outline">{t("pages.home.hero.showMore")}</Button>
        </Flex>
        <HeroPills />
      </Stack>
    </>
  );
}
