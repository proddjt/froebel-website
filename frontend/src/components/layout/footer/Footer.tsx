import { ActionIcon, Box, Flex, Image, Stack, Text, Title, Tooltip } from "@mantine/core";
import { site } from "@/config/site";
import { FacebookIcon } from "../icons/FacebookIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import logo from "../../../../public/assets/logo-clean.png";
import NextImage from "next/image";

export default function Footer() {
  return (
    <Box bg="var(--mantine-primary-color-light)" p={15}>
      <Flex
        justify="center"
        align="center"
        direction={{ base: "column", md: "row" }}
        gap={{ base: 10, md: 40 }}
      >
        <Image
          component={NextImage}
          src={logo}
          alt=""
          sizes="180px"
          loading="eager"
          h={{ base: 100, md: 160 }}
          w="auto"
          fit="contain"
        />

        <Stack align="center">
          <Title order={6} fw="bold" size={"sm"} ta={"center"} c={"var(--mantine-primary-color-7)"}>
            {site.legalName}
          </Title>
          <Title order={6} fw="bold" size={"sm"} ta={"center"} c={"var(--mantine-primary-color-7)"}>
            P.IVA {site.iva}
          </Title>
          <Stack gap={0} align="center">
            <Flex gap={1} c={"var(--mantine-primary-color-filled)"}>
              <Text size="sm" fz={"sm"}>
                {site.address.street}
              </Text>
              <Text size="sm" fz={"sm"}>
                {site.address.city}
              </Text>
            </Flex>
            <Flex c={"var(--mantine-primary-color-7)"}>
              <Text size="sm" fz={"sm"}>
                ({site.address.province})
              </Text>
              <Text size="sm" fz={"sm"}>
                {site.address.postalCode}
              </Text>
            </Flex>
          </Stack>
          <Flex gap="sm">
            <Tooltip label="Istituto Froebel Multilingue">
              <ActionIcon
                component="a"
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Istituto Froebel"
                size="lg"
                radius="xl"
                bg="var(--mantine-color-blue-7)"
                c="var(--mantine-color-white)"
              >
                <FacebookIcon size={20} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="@istituto.froebel">
              <ActionIcon
                component="a"
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Istituto Froebel"
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "pink.6", to: "grape.6", deg: 45 }}
              >
                <InstagramIcon size={20} />
              </ActionIcon>
            </Tooltip>
          </Flex>
        </Stack>
      </Flex>
    </Box>
  );
}
