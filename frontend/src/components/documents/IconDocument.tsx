import { File, FileText } from "lucide-react";

export default function IconDocument({ type }: { type: string }) {
  switch (type) {
    case "PDF":
      return <File size={15} strokeWidth={1.5} color="rgb(222, 36, 41)" />;
    case "DOCX":
      return <FileText size={15} strokeWidth={1} color="rgb(42, 120, 204)" />;
    default:
      return "";
  }
}
