"use client";
import { Stack } from "@mantine/core";
import { BookOpen, ClipboardList, GraduationCap } from "lucide-react";
import { DocumentCardProps } from "../documents/DocumentCard";
import DocumentCard from "../documents/DocumentCard";
import PageShell from "../layout/PageShell";
import { useTranslations } from "@/i18n/client";

export default function PnSection() {
  const documentSections: DocumentCardProps[] = [
    {
      sectionTitle: "Competenze e formazione",
      sectionDescription:
        "Documentazione relativa ai percorsi del Programma Nazionale Scuola e Competenze.",
      Icon: GraduationCap,
      files: [
        {
          id: 1,
          document: "Avviso PN Scuola e Competenze 2021-2027",
          documentType: "PDF",
          size: "1,85 MB",
        },
        {
          id: 2,
          document: "Decreto di Assunzione in Bilancio",
          documentType: "PDF",
          size: "420 KB",
        },
        {
          id: 3,
          document: "Scheda Adesione Famiglie",
          documentType: "DOCX",
          size: "310 KB",
        },
        {
          id: 4,
          document: "Informativa Disseminazione Progetto PN",
          documentType: "PDF",
          size: "640 KB",
        },
      ],
    },
    {
      sectionTitle: "Moduli didattici",
      sectionDescription:
        "Programmi, calendari delle attività e materiali informativi per i laboratori.",
      Icon: BookOpen,
      files: [
        {
          id: 1,
          document: "Calendario Moduli Formativi Primaria",
          documentType: "PDF",
          size: "730 KB",
        },
        {
          id: 2,
          document: "Modulo Autorizzazione Uscite e Laboratori",
          documentType: "DOCX",
          size: "245 KB",
        },
      ],
    },
    {
      sectionTitle: "Atti e rendicontazione",
      sectionDescription:
        "Verbali di commissione, relazioni intermedie e documenti di trasparenza.",
      Icon: ClipboardList,
      files: [
        {
          id: 1,
          document: "Verbale Commissione Valutazione Candidature",
          documentType: "PDF",
          size: "1,12 MB",
        },
        {
          id: 2,
          document: "Relazione Finale Attività Svolte",
          documentType: "DOCX",
          size: "1,48 MB",
        },
      ],
    },
  ];

  const t = useTranslations();

  return (
    <PageShell title={t("pages.extra.pn.title")}>
      <Stack gap={30}>
        {documentSections.map((section) => (
          <DocumentCard key={section.sectionTitle} {...section} />
        ))}
      </Stack>
    </PageShell>
  );
}
