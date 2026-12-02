import { Button, Text } from "@mantine/core";
import { DocumentFile, MAX_VISIBLE } from "./DocumentSection";
import { ChevronDown, ChevronUp } from "lucide-react";
import { SetStateAction } from "react";

export default function ShowMoreButton({
  files,
  setOpen,
  open,
}: {
  files: DocumentFile[];
  setOpen: React.Dispatch<SetStateAction<boolean>>;
  open: boolean;
}) {
  return (
    <Button w={"100%"} mt={10} onClick={() => setOpen((prev) => !prev)}>
      <Text ta={"center"} c={"white"}>
        {open ? "Mostra meno" : `Mostra altro (${files.length - MAX_VISIBLE})`}
      </Text>
      {open ? <ChevronUp color="white" /> : <ChevronDown color="white" />}
    </Button>
  );
}
