import { ActionIcon, Button, Flex } from "@mantine/core";
import { Download, Eye } from "lucide-react";

export default function ShowDownloadButtons() {
  return (
    <>
      <ActionIcon hiddenFrom="md" radius={"xl"} size={"lg"} variant="outline">
        <Eye size={15} />
      </ActionIcon>
      <Button variant="outline" visibleFrom="md">
        <Flex gap={3} justify={"center"} align={"center"}>
          <Eye size={15} />
          Mostra
        </Flex>
      </Button>
      <ActionIcon hiddenFrom="md" radius={"xl"} size={"lg"}>
        <Download size={15} />
      </ActionIcon>
      <Button visibleFrom="md">
        <Flex gap={3} justify={"center"} align={"center"}>
          <Download size={15} />
          Scarica
        </Flex>
      </Button>
    </>
  );
}
