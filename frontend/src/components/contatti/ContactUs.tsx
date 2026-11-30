import { Grid } from "@mantine/core";
import { BookOpenText, Headset, Info, Landmark } from "lucide-react";
import SingleCardContactUs from "./SingleCardContactUs";

export default function Contactus() {
  return (
    <>
      <Grid>
        <Grid.Col span={3} bd="1px solid rgba(1,1,1,0.1)" bdrs={"lg"} p={10}>
          <SingleCardContactUs
            Icon={Landmark}
            title="Amministrazione"
            subTitle="Contatta l'amministrazione"
            email="amministrazione@istitutofroebel.it"
            pec="froebelcoopsociale@pec.it"
            telephone="+39 3383869916"
          />
        </Grid.Col>
        <Grid.Col span={3} bd="1px solid rgba(1,1,1,0.1)" bdrs={"lg"} p={10}>
          <SingleCardContactUs
            Icon={Headset}
            title="Segreteria"
            subTitle="Contatta la segreteria"
            email="segreteria@istitutofroebel.it"
            telephone="+39 0818316118"
            // Da aggiungere la stringa 'dal lun al ven dalle 8.30 alle 16.30'
          />
        </Grid.Col>
        <Grid.Col span={3} bd="1px solid rgba(1,1,1,0.1)" bdrs={"lg"} p={10}>
          <SingleCardContactUs
            Icon={BookOpenText}
            title="Didattica"
            subTitle="Chiedi informazioni sulla didattica"
            email="didattica@istitutofroebel.it"
          />
        </Grid.Col>
        <Grid.Col span={3} bd="1px solid rgba(1,1,1,0.1)" bdrs={"lg"} p={10}>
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
