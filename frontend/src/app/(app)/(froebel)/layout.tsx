import { Stack } from "@mantine/core";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Stack flex={1} justify="space-between" mih="100vh" gap={0}>
      <Navbar />
      <Stack flex={1} gap={0}>
        {children}
      </Stack>
      <Footer />
    </Stack>
  );
}
