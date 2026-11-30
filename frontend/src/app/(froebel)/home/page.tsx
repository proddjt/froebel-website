"use client";
import ContactUs from "@/components/contatti/ContactUs";
import DocumentCard from "@/components/pnrr/DocumentCard";
import { Box } from "@mantine/core";
import { CircleQuestionMark, FolderOpen, Landmark, NotepadText } from "lucide-react";

export default function Page() {
  return (
    <>
      <Box mt={10} ms={10}>
        {/* <DocumentCard
          sectionDescription="Modulistica e comunicazioni ufficiali della scuola, sempre a portata di mano."
          Icon={FolderOpen}
          sectionTitle="Documenti scuola"
          files={[
            { id: 1, document: "Documento 1", documentType: "PDF", size: "2,94MB" },
            { id: 2, document: "Documento 2", documentType: "DOCX", size: "1,35MB" },
            { id: 3, document: "Documento 3", documentType: "DOCX", size: "943KB" },
            { id: 4, document: "Documento 4", documentType: "PDF", size: "5,30 MB" },
          ]}
        />

        <Box my={30}></Box>

        <DocumentCard
          sectionDescription="Regolamenti e riferimenti normativi che disciplinano la vita scolastica."
          Icon={NotepadText}
          sectionTitle="Normative"
          files={[
            { id: 1, document: "Documento 1", documentType: "PDF", size: "1,14 MB" },
            { id: 2, document: "Documento 2", documentType: "DOCX", size: "679 KB" },
          ]}
        />
        <Box my={30}></Box>

        <DocumentCard
          sectionDescription="Guide e istruzioni pratiche per orientarsi tra servizi e procedure."
          Icon={CircleQuestionMark}
          sectionTitle="Manuale"
          files={[
            { id: 1, document: "Documento 1", documentType: "PDF", size: "4,43MB" },
            { id: 2, document: "Documento 2", documentType: "DOCX", size: "604 KB" },
          ]}
        /> */}

        <ContactUs />
      </Box>
    </>
  );
}
