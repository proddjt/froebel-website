import { Box, Flex, Stack, Text, Title } from "@mantine/core";
import { LucideIcon } from "lucide-react";

type SingleCardContactUsProps = {
  Icon: LucideIcon;
  title: string;
  subTitle: string;
  email: string;
  pec?: string;
  telephone?: string;
};
export default function SingleCardContactUs({
  Icon,
  title,
  subTitle,
  email,
  pec,
  telephone,
}: SingleCardContactUsProps) {
  return (
    <Stack>
      <Flex justify={"center"}>
        <Box bdrs={"xl"}>
          <Icon size={40} />
        </Box>
      </Flex>
      <Title ta={"center"} order={2} c={"cyan.7"}>
        {title.toLocaleUpperCase()}
      </Title>
      <Flex justify={"center"}>
        <Box bd={"2px solid cyan.7"} bdrs={"xl"} w={"25%"}></Box>
      </Flex>
      <Text ta={"center"} size="md">
        {subTitle}
      </Text>
      <Text ta={"center"} mb={3}>
        {email}
      </Text>
      <Text ta={"center"}>{pec}</Text>
      <Text ta={"center"}>{telephone}</Text>
    </Stack>
  );
}
