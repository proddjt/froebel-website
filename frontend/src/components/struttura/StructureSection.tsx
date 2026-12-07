import StructureHeader from "./StructureHeader";
import StructureCarousel from "./StructureCarousel";
import { Box } from "@mantine/core";

export default function StructureSection() {
  return (
    <>
      <StructureHeader />
      <Box>
        <StructureCarousel />
      </Box>
    </>
  );
}
