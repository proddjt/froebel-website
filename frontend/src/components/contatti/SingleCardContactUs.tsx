import { Anchor, Box, Divider, Flex, Stack, Text, Title } from "@mantine/core";
import { LucideIcon, Mail, MailBadge, Phone } from "lucide-react";

type SingleCardContactUsProps = {
  Icon: LucideIcon;
  title: string;
  subTitle: string;
  email: string;
  pec?: string;
  telephone?: string;
  info?: string;
};
const ICON_SIZE = 18;
const ContactRow = ({ Icon, children }: { Icon: LucideIcon; children: React.ReactNode }) => (
  <Flex
    mih={40}
    px={10}
    gap={10}
    align="center"
    bg="color-mix(in srgb, var(--mantine-primary-color-filled) 8%, transparent)"
    bdrs="md"
  >
    <Icon
      size={ICON_SIZE}
      strokeWidth={1.5}
      color="var(--mantine-primary-color-7)"
      style={{ flexShrink: 0 }}
    />
    <Box flex={1} ta="center" fz="sm">
      {children}
    </Box>
    <Box w={ICON_SIZE} style={{ flexShrink: 0 }} />
  </Flex>
);

export default function SingleCardContactUs({
  Icon,
  title,
  subTitle,
  email,
  pec,
  telephone,
  info,
}: SingleCardContactUsProps) {
  return (
    <Stack align="center" gap="sm" h="100%">
      <Box
        bg="color-mix(in srgb, var(--mantine-primary-color-filled) 8%, transparent)"
        bdrs="xl"
        p={10}
        lh={0}
      >
        <Icon size={32} strokeWidth={1.5} color="var(--mantine-primary-color-7)" />
      </Box>
      <Title ta="center" order={2} c="var(--mantine-primary-color-7)" fz={{ base: 28, md: 24 }}>
        {title.toUpperCase()}
      </Title>
      <Divider size="md" color="var(--mantine-primary-color-7)" w="25%" />
      <Text ta="center" mih={48}>
        {subTitle}
        {info && (
          <Text ta={"center"} fw={"lighter"}>
            {info}
          </Text>
        )}
      </Text>

      <Stack gap={8} w="100%" mb="auto">
        <ContactRow Icon={Mail}>
          <Anchor inherit href={`mailto:${email}`} fz={"h6"}>
            {email}
          </Anchor>
        </ContactRow>
        {pec && (
          <ContactRow Icon={MailBadge}>
            <Anchor inherit href={`mailto:${pec}`} fz={"h6"}>
              {pec}
            </Anchor>
          </ContactRow>
        )}
        {telephone && (
          <ContactRow Icon={Phone}>
            <Anchor inherit href={`tel:${telephone.replace(/\s+/g, "")}`}>
              {telephone}
            </Anchor>
          </ContactRow>
        )}
      </Stack>
    </Stack>
  );
}
