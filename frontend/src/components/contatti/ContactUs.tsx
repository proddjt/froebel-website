import { Grid } from "@mantine/core";
import { BookOpenText, Headset, Info, Landmark } from "lucide-react";
import { site } from "@/config/site";
import ContactCard, { type Contact } from "./ContactCard";

const contacts: Contact[] = [
  {
    Icon: Landmark,
    title: "Amministrazione",
    subTitle: "Contatta l'amministrazione",
    email: "amministrazione@istitutofroebel.it",
    pec: site.contacts.pec,
    telephone: "+39 3383869916",
  },
  {
    Icon: Headset,
    title: "Segreteria",
    subTitle: "Contatta la segreteria",
    info: "Dal lun al ven dalle 8.30 alle 16.30",
    email: "segreteria@istitutofroebel.it",
    telephone: "+39 0818316118",
  },
  {
    Icon: BookOpenText,
    title: "Didattica",
    subTitle: "Chiedi informazioni sulla didattica",
    email: "didattica@istitutofroebel.it",
  },
  {
    Icon: Info,
    title: "Informazioni",
    subTitle: "Chiedi informazioni generali",
    email: "info@istitutofroebel.it",
  },
];

export default function ContactUs() {
  return (
    <Grid>
      {contacts.map((contact) => (
        <Grid.Col
          key={contact.title}
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid var(--mantine-color-default-border)"
          bdrs="lg"
          p={10}
        >
          <ContactCard contact={contact} />
        </Grid.Col>
      ))}
    </Grid>
  );
}
