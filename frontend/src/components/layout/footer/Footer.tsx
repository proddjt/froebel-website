import { ActionIcon, Box, Flex, Image, Stack, Text, Title, Tooltip } from "@mantine/core";
import { site } from "@/config/site";
import { FacebookIcon } from "../icons/FacebookIcon";
import { InstagramIcon } from "../icons/InstagramIcon";
import logo from "../../../../public/assets/logo-clean.png";

export default function Footer() {
  return (
    <Box bg="var(--mantine-color-cyan-0)" p={15}>
      <Flex justify="center" align="center">
        <Image
          src={logo.src}
          alt="Logo Istituto Froebel"
          h={{ base: 80, md: 130 }}
          w="auto"
          fit="contain"
        />

        <Stack align="center">
          <Title order={3} fw="bold" size={"lg"} ta={"center"} c={"var(--mantine-primary-color-7)"}>
            {site.legalName} - P.IVA {site.iva}
          </Title>
          <Text fw={"lighter"} c={"dimmed"} ta={"center"} size="sm" w={"75%"}>
            {site.description}
          </Text>
          <Flex gap={3} c={"cyan.7"}>
            <Text fz={"sm"}>{site.address.street}</Text>
            <Text fz={"sm"}>{site.address.city}</Text>
            <Text fz={"sm"}>({site.address.province})</Text>
            <Text fz={"sm"}>{site.address.postalCode}</Text>
          </Flex>
          <Text fw={"lighter"} fz={"sm"}>
            {site.openingHours}
          </Text>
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
                style={{ background: "#1877F2", color: "#fff" }}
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
                style={{
                  background: "rgb(231, 1, 122)",
                  color: "#fff",
                }}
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
