import { Button, Text } from "@mantine/core";
import { DocumentFile, MAX_VISIBLE } from "./DocumentCard";
import { ChevronDown, ChevronUp } from "lucide-react";
import { UseDisclosureHandlers } from "@mantine/hooks";

export default function ShowMoreButton({
  files,
  setOpen,
  open,
}: {
  files: DocumentFile[];
  setOpen: UseDisclosureHandlers;
  open: boolean;
}) {
  return (
    <Button w={"100%"} mt={10} onClick={() => setOpen}>
      <Text ta={"center"} c={"white"}>
        {open ? "Mostra meno" : `Mostra altro (${files.length - MAX_VISIBLE})`}
      </Text>
      {open ? <ChevronUp color="white" /> : <ChevronDown color="white" />}
    </Button>
  );
}
