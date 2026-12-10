import LocationSection from "@/components/dove-siamo/LocationSection";
import { getTranslations } from "@/i18n/server";
import { SimpleGrid } from "@mantine/core";

export default async function Page() {
  const t = await getTranslations();
  return (
    <>
      <SimpleGrid cols={1} h="40vh" w="40vw">
        <LocationSection />
      </SimpleGrid>
    </>
  );
}
