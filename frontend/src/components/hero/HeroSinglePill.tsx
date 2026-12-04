import { Anchor, Box, Flex, Stack, Text } from "@mantine/core";
import { LucideIcon } from "lucide-react";

type HeroSinglePillProps = {
  Icon: LucideIcon;
  label: string;
  background: string;
  href: string;
};

export default function HeroSinglePill({ Icon, label, background, href }: HeroSinglePillProps) {
  return (
    <Anchor underline="never" href={href}>
      <Box bg={background} bdrs="lg" py={15} px={10} h="100%">
        <Stack justify="center" align="center" gap={5} h="100%">
          <Box bg="white" p={3} bdrs="xl">
            <Flex justify="center" align="center" bdrs="xl" p={5} bg={background}>
              <Icon color="white" size={25} />
            </Flex>
          </Box>
          <Text fz="sm" fw="bold" c="white" ta="center">
            {label}
          </Text>
        </Stack>
      </Box>
    </Anchor>
  );
}
