import { Box, SimpleGrid } from "@mantine/core";
import type { Contatti } from "@/payload-types";
import ContactCard from "./ContactCard";

export default function ContactUs({ contacts }: { contacts: Contatti[] }) {
  return (
    <Box px={{ base: "md", md: "xl" }} py={{ base: "xl", md: 48 }}>
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </SimpleGrid>
    </Box>
  );
}
