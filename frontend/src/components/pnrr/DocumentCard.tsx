"use client";
import { Box, Button, Divider, Flex, Grid, Stack, Text, Title } from "@mantine/core";
import { ChevronDown, ChevronUp, Download, Eye, File, FileText, LucideIcon } from "lucide-react";
import React, { SetStateAction, useState } from "react";

export type DocumentCardProps = {
  sectionTitle: string;
  Icon: LucideIcon;
  files: Document[];
  sectionDescription: string;
};

export type Document = {
  id: number;
  document: string;
  documentType: string;
  size: string;
};

const MAX_VISIBLE = 3;

const ShowMoreButton = ({
  files,
  setOpen,
  open,
}: {
  files: Document[];
  setOpen: React.Dispatch<SetStateAction<boolean>>;
  open: boolean;
}) => {
  return (
    <Button w={"100%"} mt={10} onClick={() => setOpen((prev) => !prev)}>
      <Text ta={"center"} c={"white"}>
        {open ? "Mostra meno" : `Mostra altro (${files.length - MAX_VISIBLE})`}
      </Text>
      {open ? <ChevronUp color="white" /> : <ChevronDown color="white" />}
    </Button>
  );
};

const IconDocument = ({ type }: { type: string }) => {
  switch (type) {
    case "PDF":
      return <File strokeWidth={1.5} color="rgb(222, 36, 41)" />;
    case "DOCX":
      return <FileText size={23} strokeWidth={1} color="rgb(42, 120, 204)" />;
    default:
      return "";
  }
};

const SingleDocument = ({
  document,
  documentType,
  description,
  size,
}: {
  document?: string;
  documentType?: string;
  description?: string;
  size: string;
}) => {
  return (
    <Box bd="1px solid rgba(1,1,1,0.1)" bdrs={"lg"} p={8} bg="gray.0">
      <Flex justify={"space-between"}>
        <Flex justify={"center"} align={"center"} gap={5}>
          <IconDocument type={documentType as string} />
          <Text size="xl">{description}</Text>
          <Stack gap={0}>
            <Title order={4} fw={"bold"}>
              {document}
            </Title>
            <Text fz={"xs"} c={"dimmed"}>
              {documentType} - {size}
            </Text>
          </Stack>
        </Flex>
        <Flex align={"center"} gap={10}>
          <Button variant="outline">
            <Flex gap={3} justify={"center"} align={"center"}>
              <Eye size={15} />
              Mostra
            </Flex>
          </Button>
          <Button>
            <Flex gap={3} justify={"center"} align={"center"}>
              <Download size={15} />
              Scarica
            </Flex>
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
};

export default function DocumentCard({
  sectionTitle,
  files,
  Icon,
  sectionDescription,
}: DocumentCardProps) {
  const [open, setOpen] = useState<boolean>(false);
  const hasMore = files.length > MAX_VISIBLE;
  const visibleFiles = open ? files : files.slice(0, MAX_VISIBLE);
  return (
    <>
      <Box bd="1px solid rgba(1, 1, 1, 0.1)" bdrs={"lg"} p={10} w={"75%"}>
        <Grid>
          <Grid.Col span={3} p={10}>
            <Stack justify={"center"} align={"center"}>
              <Box bg="cyan.7" p={15} bdrs={"xl"}>
                <Flex justify={"center"} align={"center"}>
                  <Icon size={30} color={"white"} />
                </Flex>
              </Box>
              <Title order={2} ta={"center"} fw={"bolder"}>
                {sectionTitle}
              </Title>
            </Stack>
            <Flex justify={"center"} my={10}>
              <Box bd={"2px solid cyan.7"} bdrs={"lg"} w={"25%"}></Box>
            </Flex>

            <Text ta={"center"}>{sectionDescription}</Text>
          </Grid.Col>

          <Divider orientation="vertical" />

          <Grid.Col span={"auto"}>
            <Stack justify="start">
              {visibleFiles.map((file) => (
                <SingleDocument
                  key={file.id}
                  document={file.document}
                  documentType={file.documentType}
                  size={file.size}
                />
              ))}
            </Stack>
            {hasMore && <ShowMoreButton open={open} setOpen={setOpen} files={files} />}
          </Grid.Col>
        </Grid>
      </Box>
    </>
  );
}
