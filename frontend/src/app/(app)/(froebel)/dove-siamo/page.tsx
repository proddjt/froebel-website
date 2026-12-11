import LocationSection from "@/components/dove-siamo/LocationSection";
import SchoolInfo from "@/components/dove-siamo/SchoolInfo";
import PageShell from "@/components/layout/PageShell";
import { getGeneralInfo } from "@/data/general-info";
import { getLocale, getTranslations } from "@/i18n/server";
import { Box, SimpleGrid } from "@mantine/core";

export default async function Page() {
  const locale = await getLocale();
  const [t, { data, error }] = await Promise.all([getTranslations(), getGeneralInfo(locale)]);

  return (
    <PageShell title={t("pages.dove_siamo.title")}>
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="xl">
        <Box
          w="100%"
          mih={{ base: 320, md: 450 }}
          bdrs="lg"
          style={{ overflow: "hidden", display: "flex" }}
        >
          <LocationSection />
        </Box>
        {error === null && data && <SchoolInfo info={data} />}
      </SimpleGrid>
    </PageShell>
  );
}
