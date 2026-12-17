"use client";
import { CircleQuestionMark, FolderOpen, NotepadText } from "lucide-react";
import { DocumentCardProps } from "../documents/DocumentCard";
import { Stack } from "@mantine/core";
import DocumentCard from "../documents/DocumentCard";
import { useTranslations } from "@/i18n/client";
import PageShell from "../layout/PageShell";

export default function PnrrSection() {
  const documentSections: DocumentCardProps[] = [
    {
      sectionTitle: "Documenti scuola",
      sectionDescription:
        "Modulistica e comunicazioni ufficiali della scuola, sempre a portata di mano.",
      Icon: FolderOpen,
      files: [
        {
          id: 1,
          document: "Documento con il titolo veramente tanto lungo incredibie ua",
          documentType: "PDF",
          size: "2,94 MB",
        },
        { id: 2, document: "Documento 2", documentType: "DOCX", size: "1,35 MB" },
        { id: 3, document: "Documento 3", documentType: "DOCX", size: "943 KB" },
        { id: 4, document: "Documento 4", documentType: "PDF", size: "512 KB" },
      ],
    },
    {
      sectionTitle: "Normative",
      sectionDescription:
        "Regolamenti e riferimenti normativi che disciplinano la vita scolastica.",
      Icon: NotepadText,
      files: [
        { id: 1, document: "Documento 1", documentType: "PDF", size: "1,14 MB" },
        { id: 2, document: "Documento 2", documentType: "DOCX", size: "679 KB" },
      ],
    },
    {
      sectionTitle: "Manuale",
      sectionDescription: "Guide e istruzioni pratiche per orientarsi tra servizi e procedure.",
      Icon: CircleQuestionMark,
      files: [
        { id: 1, document: "Documento 1", documentType: "PDF", size: "4,43 MB" },
        { id: 2, document: "Documento 2", documentType: "DOCX", size: "604 KB" },
      ],
    },
  ];

  const t = useTranslations();

  return (
    <PageShell title={t("pages.extra.pnrr.title")}>
      <Stack gap={30}>
        {documentSections.map((section) => (
          <DocumentCard key={section.sectionTitle} {...section} />
        ))}
      </Stack>
    </PageShell>
  );
}
