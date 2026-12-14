"use client";
import { Box, Divider, Flex, Grid, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { LucideIcon } from "lucide-react";
import ShowMoreButton from "./ShowMoreButton";
import SingleDocument from "./SingleDocument";
import { useDisclosure, useElementSize } from "@mantine/hooks";
import AppDivider from "../layout/AppDivider";

export type DocumentCardProps = {
  sectionTitle: string;
  Icon: LucideIcon;
  files: DocumentFile[];
  sectionDescription: string;
};

export type DocumentFile = {
  id: number;
  document: string;
  documentType: string;
  size: string;
  previewUrl?: string;
};

const CARD_MIN_WIDTH = 170;
const CARD_GAP = 12;

export default function DocumentCard({
  sectionTitle,
  files,
  Icon,
  sectionDescription,
}: DocumentCardProps) {
  const [open, { toggle }] = useDisclosure(false);
  const { ref, width } = useElementSize();

  const perRow =
    width > 0 ? Math.max(1, Math.floor((width + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP))) : 3;
  const hiddenCount = Math.max(0, files.length - perRow);
  const visibleFiles = open ? files : files.slice(0, perRow);

  return (
    <Box bd="1px solid var(--mantine-color-default-border)" bdrs="lg" m={{ base: 10, md: 10 }}>
      <Grid>
        <Grid.Col span={{ base: 12, md: 3 }} p={10}>
          <Stack justify="center" align="center">
            <Box bg="var(--mantine-primary-color-filled)" p={15} bdrs="xl">
              <Flex justify="center" align="center">
                <Icon size={30} color="white" />
              </Flex>
            </Box>
            <Title order={2} ta="center" fw="bolder" c="var(--mantine-primary-color-filled)">
              {sectionTitle}
            </Title>
          </Stack>
          <Stack align="center" my={10}>
            <AppDivider w={108} h={4} orientation={90} />
          </Stack>
          <Text ta="center">{sectionDescription}</Text>
        </Grid.Col>

        <Divider orientation="vertical" visibleFrom="md" />

        <Grid.Col span={{ base: 12, md: "auto" }} p={10}>
          <SimpleGrid ref={ref} minColWidth={CARD_MIN_WIDTH} spacing={CARD_GAP}>
            {visibleFiles.map((file) => (
              <SingleDocument key={file.id} document={file} />
            ))}
          </SimpleGrid>
          {hiddenCount > 0 ? (
            <ShowMoreButton open={open} toggle={toggle} hiddenCount={hiddenCount} />
          ) : null}
        </Grid.Col>
      </Grid>
    </Box>
  );
}
