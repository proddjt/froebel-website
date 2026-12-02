import { Anchor, Box, Divider, Stack, Text, Title } from "@mantine/core";
import { LucideIcon, Mail, MailBadge, Phone } from "lucide-react";
import ContactRow from "./ContactRow";

export type Contact = {
  Icon: LucideIcon;
  title: string;
  subTitle: string;
  email: string;
  pec?: string;
  telephone?: string;
  info?: string;
};

type ContactCardProps = {
  contact: Contact;
};

export default function ContactCard({ contact }: ContactCardProps) {
  const Icon = contact.Icon;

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
        {contact.title.toUpperCase()}
      </Title>
      <Divider size="md" color="var(--mantine-primary-color-7)" w="25%" />
      <Text ta="center" mih={48}>
        {contact.subTitle}
        {contact.info && (
          <Text component="span" display="block" ta="center" fw="lighter">
            {contact.info}
          </Text>
        )}
      </Text>

      <Stack gap={8} w="100%" mb="auto">
        <ContactRow Icon={Mail}>
          <Anchor inherit href={`mailto:${contact.email}`} fz="h6">
            {contact.email}
          </Anchor>
        </ContactRow>
        {contact.pec && (
          <ContactRow Icon={MailBadge}>
            <Anchor inherit href={`mailto:${contact.pec}`} fz="h6">
              {contact.pec}
            </Anchor>
          </ContactRow>
        )}
        {contact.telephone && (
          <ContactRow Icon={Phone}>
            <Anchor inherit href={`tel:${contact.telephone.replace(/\s+/g, "")}`}>
              {contact.telephone}
            </Anchor>
          </ContactRow>
        )}
      </Stack>
    </Stack>
  );
}
