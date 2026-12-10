import HeroSection from "@/components/hero/HeroSection";
import InstagramWidget from "@/components/home/instagram/InstagramWidget";
import UpcomingEvents from "@/components/home/upcomingEvents/UpcomingEvents";
import { SimpleGrid } from "@mantine/core";

export default async function Page() {
  // i18n-use-comment t("pages.home.title")
  return (
    <>
      <HeroSection />
      <SimpleGrid cols={2}>
        <UpcomingEvents />
        <InstagramWidget />
      </SimpleGrid>
    </>
  );
}
