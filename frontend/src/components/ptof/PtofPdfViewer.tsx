"use client";

import dynamic from "next/dynamic";
import { Center, Loader } from "@mantine/core";

const PtofPdfCanvas = dynamic(() => import("./PtofPdfCanvas"), {
  ssr: false,
  loading: () => (
    <Center py="xl">
      <Loader />
    </Center>
  ),
});

type PtofPdfViewerProps = {
  file: string;
};

export default function PtofPdfViewer({ file }: PtofPdfViewerProps) {
  return <PtofPdfCanvas file={file} />;
}
