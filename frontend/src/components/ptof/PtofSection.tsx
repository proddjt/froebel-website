import { Box, Image } from "@mantine/core";
import NextImage from "next/image";
import placeholder from "../../../public/assets/ptof/ptofMock.png";
import { getTranslations } from "@/i18n/server";
import PageShell from "../layout/PageShell";

export default async function PtofSection() {
  const t = await getTranslations();

  return (
    <>
      <PageShell title={t("pages.ptof.title").toLocaleUpperCase()}>
        <Box maw={600} mx="auto">
          <Image
            component={NextImage}
            alt=""
            src={placeholder}
            w="100%"
            h="auto"
            fit="contain"
            radius="md"
            style={{ boxShadow: "var(--mantine-shadow-md)" }}
          />
        </Box>
      </PageShell>
    </>
  );
}
