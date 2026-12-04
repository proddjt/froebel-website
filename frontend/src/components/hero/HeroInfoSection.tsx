import { Button, Flex, Stack, Text, Title } from "@mantine/core";
import { Globe } from "lucide-react";

export default function HeroInfoSection() {
  return (
    <>
      <Stack justify={"center"} align={"start"}>
        <Flex justify={"center"} align={"center"} gap={5}>
          <Text ta={"start"}>ISTITUTO PARITARIO</Text>
          <Flex justify="center" align="center" gap={4} bg="red" px={8} py={4} bdrs="xl" c="white">
            <Globe size={15} aria-hidden />
            <Text span fz="sm" fw={700} lh={1}>
              MULTILINGUE
            </Text>
          </Flex>
        </Flex>
        <Title ta={"start"} c={"cyan.7"}>
          Crescere felici, dal nido alla quinta elementare
        </Title>
        <Text w={"75%"} c={"dimmed"}>
          Un istituto
          <Text span c={"red"} fw={"bold"} p={4}>
            multilingue
          </Text>
          dove bambini e ragazzi imparano con entusiasmo ogni giorno
        </Text>
        <Flex justify={"center"} align={"center"} gap={5}>
          <Button>Prenota un appuntamento</Button>
          <Button variant="outline">Scopri i percorsi</Button>
        </Flex>
        <Flex justify={"center"} align={"center"} gap={10}>
          <Text bg={"var(--mantine-color-orange-2)"} py={3} px={10} bdrs={"xl"}>
            Asilo nido 0-3
          </Text>
          <Text bg={"var(--mantine-color-red-2)"} py={3} px={10} bdrs={"xl"}>
            Infanzia 3-6
          </Text>
          <Text bg={"var(--mantine-color-grape-1)"} py={3} px={10} bdrs={"xl"}>
            Primaria 6-11
          </Text>
        </Flex>
      </Stack>
    </>
  );
}
