"use client";

import { Stack } from "@mantine/core";
import { Award, FileCheck, Laptop } from "lucide-react";
import { DocumentCardProps } from "../documents/DocumentCard";
import DocumentCard from "../documents/DocumentCard";
import { useTranslations } from "@/i18n/client";
import PageShell from "../layout/PageShell";

export default function PonSection() {
  const documentSections: DocumentCardProps[] = [
    {
      sectionTitle: "Bandi e avvisi",
      sectionDescription:
        "Avvisi pubblici, determine dirigenziali e documenti di avvio dei progetti PON.",
      Icon: FileCheck,
      files: [
        {
          id: 1,
          document: "Avviso Pubblico PON FESR Ambienti digitali",
          documentType: "PDF",
          size: "490 KB",
        },
        {
          id: 2,
          document: "Determina Dirigenziale Avvio Progetto",
          documentType: "PDF",
          size: "4,10 MB",
        },
        {
          id: 3,
          document: "Modulo Domanda di Partecipazione Studenti",
          documentType: "DOCX",
          size: "560 KB",
        },
        {
          id: 4,
          document: "Nomina RUP Progetto PON",
          documentType: "PDF",
          size: "320 KB",
        },
      ],
    },
    {
      sectionTitle: "Ambienti digitali",
      sectionDescription:
        "Schede tecniche, capitolati e documentazione per le attrezzature di laboratorio.",
      Icon: Laptop,
      files: [
        {
          id: 1,
          document: "Scheda Tecnica Attrezzatura Laboratorio",
          documentType: "DOCX",
          size: "800 KB",
        },
        {
          id: 2,
          document: "Capitolato Tecnico Forniture Digitali",
          documentType: "PDF",
          size: "2,15 MB",
        },
      ],
    },
    {
      sectionTitle: "Graduatorie e incarichi",
      sectionDescription:
        "Graduatorie provvisorie, definitive e lettere di incarico per esperti e tutor.",
      Icon: Award,
      files: [
        {
          id: 1,
          document: "Graduatoria Provvisoria Esperti Esterni",
          documentType: "DOCX",
          size: "2,80 MB",
        },
        {
          id: 2,
          document: "Graduatoria Definitiva Tutor Interni",
          documentType: "PDF",
          size: "910 KB",
        },
      ],
    },
  ];

  const t = useTranslations();

  return (
    <PageShell title={t("pages.extra.pon.title")}>
      <Stack gap={30}>
        {documentSections.map((section) => (
          <DocumentCard key={section.sectionTitle} {...section} />
        ))}
      </Stack>
    </PageShell>
  );
}
