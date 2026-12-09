import { Box, Container, Image, Title } from "@mantine/core";
import NextImage from "next/image";
import placeholder from "../../../../../../public/assets/ptof/ptofMock.png";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();

  return (
    <Container size="xl" py="xl">
      <Title ta="center" order={2} c="var(--mantine-primary-color-filled)">
        {t("pages.ptof.title").toLocaleUpperCase()} 2024/2027
      </Title>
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
  );
}
