"use client";
import { Box, Divider, Flex, Grid, Stack, Text, Title } from "@mantine/core";
import { LucideIcon } from "lucide-react";
import ShowMoreButton from "./ShowMoreButton";
import SingleDocument from "./SingleDocument";
import { useDisclosure } from "@mantine/hooks";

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

export const MAX_VISIBLE = 3;

export default function DocumentCard({
  sectionTitle,
  files,
  Icon,
  sectionDescription,
}: DocumentCardProps) {
  const [open, setOpen] = useDisclosure(false);
  const hasMore = files.length > MAX_VISIBLE;
  const visibleFiles = open ? files : files.slice(0, MAX_VISIBLE);
  return (
    <>
      <Box bd="1px solid var(--mantine-color-default-border)" bdrs={"lg"} p={10}>
        <Grid>
          <Grid.Col span={{ base: 12, md: 3 }} p={10}>
            <Stack justify={"center"} align={"center"}>
              <Box bg="var(--mantine-primary-color-filled)" p={15} bdrs={"xl"}>
                <Flex justify={"center"} align={"center"}>
                  <Icon size={30} color={"white"} />
                </Flex>
              </Box>
              <Title order={2} ta={"center"} fw={"bolder"}>
                {sectionTitle}
              </Title>
            </Stack>
            <Flex justify={"center"} my={10}>
              <Divider bd={"2px solid var(--mantine-primary-color-7)"} bdrs={"lg"} w={"25%"} />
            </Flex>

            <Text ta={"center"}>{sectionDescription}</Text>
          </Grid.Col>

          <Divider orientation="vertical" visibleFrom="md" />

          <Grid.Col span={{ base: 12, md: "auto" }}>
            <Stack gap={10}>
              {visibleFiles.map((file) => (
                <SingleDocument
                  key={file.id}
                  document={file.document}
                  documentType={file.documentType}
                  size={file.size}
                />
              ))}
            </Stack>
            {hasMore ? <ShowMoreButton open={open} setOpen={setOpen} files={files} /> : null}
          </Grid.Col>
        </Grid>
      </Box>
    </>
  );
}
