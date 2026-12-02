import { Grid } from "@mantine/core";
import { BookOpenText, Headset, Info, Landmark } from "lucide-react";
import SingleCardContactUs from "./SingleCardContactUs";

export default function ContactUs() {
  return (
    <>
      <Grid>
        <Grid.Col
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid rgba(1,1,1,0.1)"
          bdrs={"lg"}
          p={10}
        >
          <SingleCardContactUs
            Icon={Landmark}
            title="Amministrazione"
            subTitle="Contatta l'amministrazione"
            email="amministrazione@istitutofroebel.it"
            pec="froebelcoopsociale@pec.it"
            telephone="+39 3383869916"
          />
        </Grid.Col>
        <Grid.Col
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid rgba(1,1,1,0.1)"
          bdrs={"lg"}
          p={10}
        >
          <SingleCardContactUs
            Icon={Headset}
            title="Segreteria"
            subTitle="Contatta la segreteria"
            info="dal lun al ven dalle 8.30 alle 16.30"
            email="segreteria@istitutofroebel.it"
            telephone="+39 0818316118"
          />
        </Grid.Col>
        <Grid.Col
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid rgba(1,1,1,0.1)"
          bdrs={"lg"}
          p={10}
        >
          <SingleCardContactUs
            Icon={BookOpenText}
            title="Didattica"
            subTitle="Chiedi informazioni sulla didattica"
            email="didattica@istitutofroebel.it"
          />
        </Grid.Col>
        <Grid.Col
          span={{ base: 12, md: 6, lg: 3 }}
          bd="1px solid rgba(1,1,1,0.1)"
          bdrs={"lg"}
          p={10}
        >
          <SingleCardContactUs
            Icon={Info}
            title="Informazioni"
            subTitle="Chiedi informazioni generali"
            email="info@istitutofroebel.it"
          />
        </Grid.Col>
      </Grid>
    </>
  );
}
