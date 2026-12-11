import { Box, Group, Text, ThemeIcon } from "@mantine/core";

export type Step = {
  number: string;
  title: string;
  description: string;
};
type WorkWithUsProgramProps = {
  step: Step;
};

export default function WorkWithUsStep({ step }: WorkWithUsProgramProps) {
  return (
    <>
      <Group key={step.number} wrap="nowrap" align="flex-start" gap="xs">
        <ThemeIcon
          size="sm"
          radius="xl"
          color="var(--mantine-primary-color-filled)"
          variant="filled"
        >
          <Text fz="xs" fw={700}>
            {step.number}
          </Text>
        </ThemeIcon>
        <Box>
          <Text fw={700} fz="xs" c="var(--mantine-primary-color-9)">
            {step.title}
          </Text>
          <Text fz="xs" c="dimmed">
            {step.description}
          </Text>
        </Box>
      </Group>
    </>
  );
}
