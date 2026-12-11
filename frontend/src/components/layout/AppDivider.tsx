import { Box } from "@mantine/core";

type AppDividerProps = {
  w: number;
  h: number;
  orientation: number;
};

export default function AppDivider({ w, h, orientation }: AppDividerProps) {
  return (
    <Box
      w={w}
      h={h}
      bdrs="xl"
      style={{
        background: `linear-gradient(${orientation}deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))`,
      }}
    />
  );
}
