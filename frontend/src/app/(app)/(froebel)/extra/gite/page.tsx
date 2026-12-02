"use client";
import { FileText } from "lucide-react";
import ContactUs from "@/components/contatti/ContactUs";
import DocumentSection, { type DocumentFile } from "@/components/documents/DocumentCard";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";

const mockDocuments: DocumentFile[] = [
  {
    id: 1,
    document: "PTOF — Piano Triennale dell'Offerta Formativa 2025/2028",
    documentType: "PDF",
    size: "2.4 MB",
  },
  {
    id: 2,
    document: "Regolamento d'Istituto e Patto di Corresponsabilità",
    documentType: "PDF",
    size: "1.1 MB",
  },
  {
    id: 3,
    document: "Calendario Scolastico 2026/2027",
    documentType: "PDF",
    size: "480 KB",
  },
  {
    id: 4,
    document: "Modulo di iscrizione — Anno Scolastico 2026/2027",
    documentType: "DOCX",
    size: "320 KB",
  },
];

export default function Page() {
  return (
    <>
      <Navbar />
      <Footer />
      <ContactUs />
      <DocumentSection
        sectionTitle="Documenti Ufficiali"
        sectionDescription="Consulta e scarica la documentazione scolastica, i regolamenti e i moduli di iscrizione."
        Icon={FileText}
        files={mockDocuments}
      />
    </>
  );
}
