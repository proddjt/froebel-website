import { Box, Container, Image } from "@mantine/core";
import NextImage from "next/image";
import placeholder from "../../../public/assets/ptof/ptofMock.png";
import { getTranslations } from "@/i18n/server";
import AppHeader from "../layout/AppHeader";

export default async function PtofSection() {
  const t = await getTranslations();

  return (
    <>
      <AppHeader title={t("pages.ptof.title").toLocaleUpperCase()} />
      <Container size="xl" py="xl">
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
      </Container>
    </>
  );
}
