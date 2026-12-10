import LocationSection from "@/components/dove-siamo/LocationSection";
import SchoolInfo from "@/components/dove-siamo/SchoolInfo";
import AppHeader from "@/components/layout/AppHeader";
import { getGeneralInfo } from "@/data/general-info";
import { getLocale, getTranslations } from "@/i18n/server";
import { Box, Container, SimpleGrid } from "@mantine/core";

export default async function Page() {
  const locale = await getLocale();
  const [t, { data, error }] = await Promise.all([getTranslations(), getGeneralInfo(locale)]);

  const directionsUrl =
    error === null && data
      ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
          `${data.address.street}, ${data.address.postalCode} ${data.address.city} (${data.address.province})`,
        )}`
      : undefined;

  return (
    <>
      <AppHeader title={t("pages.dove_siamo.title")} />
      <Container size="xl" w="100%" py={{ base: "xl", md: 48 }}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
          <Box
            w="100%"
            mih={{ base: 320, md: 450 }}
            bdrs="lg"
            style={{ overflow: "hidden", display: "flex" }}
          >
            <LocationSection directionsUrl={directionsUrl} />
          </Box>
          {error === null && data && <SchoolInfo info={data} />}
        </SimpleGrid>
      </Container>
    </>
  );
}
