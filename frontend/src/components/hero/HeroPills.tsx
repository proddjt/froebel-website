"use client";
import { useTranslations } from "@/i18n/client";
import { SimpleGrid } from "@mantine/core";
import { Baby, Backpack, School } from "lucide-react";
import HeroSinglePill from "./HeroSinglePill";

export default function HeroPills() {
  const t = useTranslations();
  return (
    <SimpleGrid cols={3} mx={{ base: "auto", md: 0 }}>
      <HeroSinglePill
        background="var(--mantine-color-orange-2)"
        Icon={Baby}
        label={t("pages.home.hero.nursery")}
        href="/didattica/nido"
      />
      <HeroSinglePill
        background="var(--mantine-color-red-2)"
        Icon={School}
        label={t("pages.home.hero.kindergarten")}
        href="/didattica/infanzia"
      />
      <HeroSinglePill
        background="var(--mantine-color-grape-1)"
        Icon={Backpack}
        label={t("pages.home.hero.primary")}
        href="/didattica/primaria"
      />
    </SimpleGrid>
  );
}
