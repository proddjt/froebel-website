import { Anchor, Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { Mail, MailBadge, Phone } from "lucide-react";

import AppDivider from "@/components/layout/AppDivider";
import { CmsIcon } from "@/components/layout/CmsIcon";
import type { Contatti } from "@/payload-types";
import ContactRow from "./ContactRow";

type ContactCardProps = {
  contact: Contatti;
};

export default function ContactCard({ contact: doc }: ContactCardProps) {
  const contact = {
    icon: doc["icon"],
    title: doc["name"],
    subTitle: doc["subtitle"],
    info: doc["additionalInfo"],
    email: doc["email"],
    pec: doc["pec"],
    telephone: doc["phone"],
  };

  return (
    <Paper withBorder shadow="sm" radius="lg" p={{ base: "lg", md: "xl" }} h="100%">
      <Stack align="center" gap="md" h="100%">
        <ThemeIcon variant="light" color="cyan" size={64} radius="xl">
          <CmsIcon name={contact.icon} size={32} strokeWidth={1.6} />
        </ThemeIcon>

        <Title
          ta="center"
          order={2}
          c="var(--mantine-primary-color-filled)"
          fz={{ base: 24, md: 22 }}
        >
          {contact.title.toLocaleUpperCase()}
        </Title>

        <AppDivider w={64} h={4} orientation={90} />

        <Stack gap={4} align="center" mih={56}>
          <Text ta="center" fz="sm" c="dimmed">
            {contact.subTitle}
          </Text>
          {contact.info && (
            <Text ta="center" fz="xs" c="dimmed">
              {contact.info}
            </Text>
          )}
        </Stack>

        <Stack gap="sm" w="100%" pt="sm" justify="start">
          <ContactRow Icon={Mail}>
            <Anchor
              inherit
              href={`mailto:${contact.email}`}
              c="var(--mantine-color-cyan-9)"
              fw={500}
            >
              {contact.email}
            </Anchor>
          </ContactRow>

          {contact.pec && (
            <ContactRow Icon={MailBadge}>
              <Anchor
                inherit
                href={`mailto:${contact.pec}`}
                c="var(--mantine-color-cyan-9)"
                fw={500}
              >
                {contact.pec}
              </Anchor>
            </ContactRow>
          )}

          {contact.telephone && (
            <ContactRow Icon={Phone}>
              <Anchor
                inherit
                href={`tel:${contact.telephone.replace(/\s+/g, "")}`}
                c="var(--mantine-color-cyan-9)"
                fw={500}
              >
                {contact.telephone}
              </Anchor>
            </ContactRow>
          )}
        </Stack>
      </Stack>
    </Paper>
  );
}
