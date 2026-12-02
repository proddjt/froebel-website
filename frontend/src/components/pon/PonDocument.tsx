import { Box, Flex, Image, Stack, Text, Title } from "@mantine/core";
import ShowDownloadButtons from "../documents/ShowDownloadButtons";

export type PonDocumentProps = {
  documentType: string;
  title: string;
  size: string;
  date: string;
};

export default function PonDocument({ documentType, title, size, date }: PonDocumentProps) {
  return (
    <>
      <Stack justify="center" p={10} align="center" pos={"relative"}>
        <Box
          pos={"absolute"}
          top={5}
          right={5}
          bg={documentType === "PDF" ? "rgb(222, 36, 41)" : "rgb(42, 120, 204)"}
          px={5}
          bdrs={"md"}
        >
          <Text fz={15} c={"white"}>
            {documentType}
          </Text>
        </Box>
        <Image
          alt="documento"
          fit="contain"
          w={"100%"}
          h={200}
          src={
            "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Documento_Espa%C3%B1ol.jpg/250px-Documento_Espa%C3%B1ol.jpg?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
          }
        />
        <Title order={4} ta={"center"} fw={"bold"} lineClamp={1}>
          {title}
        </Title>
        <Text ta={"center"} fw={"lighter"} c={"dimmed"}>
          {documentType} - {size} - {date}
        </Text>
      </Stack>
      <Flex justify={"center"} align={"center"} gap={5}>
        <ShowDownloadButtons />
      </Flex>
    </>
  );
}
