import { Grid, GridCol } from "@mantine/core";

import type { Contatti } from "@/payload-types";
import ContactCard from "./ContactCard";

export default function ContactUs({ contacts }: { contacts: Contatti[] }) {
  return (
    <Grid>
      {contacts.map((contact) => (
        <GridCol
          key={contact.id}
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid var(--mantine-color-default-border)"
          bdrs="lg"
          p={10}
        >
          <ContactCard contact={contact} />
        </GridCol>
      ))}
    </Grid>
  );
}
