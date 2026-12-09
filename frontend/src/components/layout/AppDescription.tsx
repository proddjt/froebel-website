import { Box, Flex, Text } from "@mantine/core";

export default function AppDescription({ description }: { description: string }) {
  return (
    <Flex justify="center" align="center">
      <Box p={10}>
        <Text ta="center" maw={760} fz={{ base: "md", md: "lg" }} lh={1.8} c="dimmed">
          {description}
        </Text>
      </Box>
    </Flex>
  );
}
