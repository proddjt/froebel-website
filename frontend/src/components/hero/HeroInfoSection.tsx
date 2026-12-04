"use client";
import { useTranslations } from "@/i18n/client";
import { Button, Flex, Stack, Text, Title } from "@mantine/core";
import { Globe } from "lucide-react";

export default function HeroInfoSection() {
  const t = useTranslations();
  return (
    <>
      <Stack justify="center" align="start">
        <Flex justify="center" align="center" gap={5}>
          <Text ta="start">{t("pages.home.hero.title")}</Text>
          <Flex justify="center" align="center" gap={4} bg="red" px={8} py={4} bdrs="xl" c="white">
            <Globe size={15} aria-hidden />
            <Text span fz="sm" fw={700} lh={1}>
              {t("pages.home.hero.multi")}
            </Text>
          </Flex>
        </Flex>
        <Title ta="start" c="cyan.7">
          {t("pages.home.hero.growing")}
        </Title>
        <Text w="75%" c="dimmed">
          {t("pages.home.hero.phrase")}
        </Text>
        <Flex justify="center" align="center" gap={5}>
          <Button>{t("pages.home.hero.book")}</Button>
          <Button variant="outline">{t("pages.home.hero.showMore")}</Button>
        </Flex>
        <Flex justify="center" align="center" gap={10}>
          <Text bg="var(--mantine-color-orange-2)" py={3} px={10} bdrs="xl">
            {t("pages.home.hero.nursery")}
          </Text>
          <Text bg="var(--mantine-color-red-2)" py={3} px={10} bdrs="xl">
            {t("pages.home.hero.kindergarten")}
          </Text>
          <Text bg="var(--mantine-color-grape-1)" py={3} px={10} bdrs="xl">
            {t("pages.home.hero.primary")}
          </Text>
        </Flex>
      </Stack>
    </>
  );
}
