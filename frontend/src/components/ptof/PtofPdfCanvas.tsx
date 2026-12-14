"use client";

import { useState } from "react";
import { Box, Center, Loader, Stack } from "@mantine/core";
import { useElementSize } from "@mantine/hooks";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

type PtofPdfCanvasProps = {
  file: string;
};

export default function PtofPdfCanvas({ file }: PtofPdfCanvasProps) {
  const [numPages, setNumPages] = useState<number>(0);
  const { ref, width } = useElementSize();

  return (
    <Box ref={ref} w="100%">
      <Document
        file={file}
        onLoadSuccess={({ numPages: total }) => setNumPages(total)}
        loading={
          <Center py="xl">
            <Loader />
          </Center>
        }
      >
        <Stack gap="md">
          {Array.from({ length: numPages }, (_, index) => (
            <Box
              key={index + 1}
              bdrs="md"
              style={{
                overflow: "hidden",
                boxShadow: "var(--mantine-shadow-md)",
              }}
            >
              <Page
                pageNumber={index + 1}
                width={width || undefined}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </Box>
          ))}
        </Stack>
      </Document>
    </Box>
  );
}
