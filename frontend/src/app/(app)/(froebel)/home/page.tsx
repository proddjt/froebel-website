import HeroSection from "@/components/hero/HeroSection";
import UpcomingEvents from "@/components/upcomingEvents/UpcomingEvents";
import { Box } from "@mantine/core";

export default async function Page() {
  // i18n-use-comment t("pages.home.title")
  return (
    <>
      <HeroSection />
      <Box bg="linear-gradient(180deg, var(--mantine-color-body) 0%, var(--mantine-color-gray-1) 100%)">
        <UpcomingEvents />
      </Box>
    </>
  );
}
