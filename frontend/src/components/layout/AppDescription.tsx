import { Paper, Text } from "@mantine/core";

type AppDescriptionProps = {
  description: string;
  color?: "cyan" | "orange" | "red" | "grape" | "pink";
};

export default function AppDescription({ description, color = "cyan" }: AppDescriptionProps) {
  return (
    <Paper
      w="100%"
      maw={860}
      mx="auto"
      mt={{ base: "lg", md: "xl" }}
      p={{ base: "lg", md: "xl" }}
      radius="xl"
      bg={`var(--mantine-color-${color}-0)`}
      style={{
        border: `1px solid var(--mantine-color-${color}-2)`,
        borderTop: `4px solid var(--mantine-color-${color}-5)`,
      }}
    >
      <Text
        ta={{ base: "left", md: "center" }}
        fz={{ base: "md", md: "lg" }}
        lh={1.8}
        c="var(--mantine-color-dark-7)"
      >
        {description}
      </Text>
    </Paper>
  );
}
