import { File, FileText } from "lucide-react";

export default function IconDocument({ type }: { type: string }) {
  switch (type) {
    case "PDF":
      return <File size={15} strokeWidth={1.5} color="var(--mantine-color-red-7)" />;
    case "DOCX":
      return <FileText size={15} strokeWidth={1} color="var(--mantine-color-blue-7)" />;
    default:
      return "";
  }
}
