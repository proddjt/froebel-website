import { Button, Center } from "@mantine/core";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function ShowMoreButton({
  hiddenCount,
  toggle,
  open,
}: {
  hiddenCount: number;
  toggle: () => void;
  open: boolean;
}) {
  return (
    <Center mt="md">
      <Button
        variant="subtle"
        radius="xl"
        size="sm"
        onClick={toggle}
        rightSection={open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      >
        {open ? "Mostra meno" : `Mostra altri ${hiddenCount}`}
      </Button>
    </Center>
  );
}
