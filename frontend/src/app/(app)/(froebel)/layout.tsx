import { Stack } from "@mantine/core";
import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Stack flex={1} justify="space-between" mih="100vh">
      <Navbar />
      <Stack flex={1} mih={{ base: "100vh" }}>
        {children}
      </Stack>
      <Footer />
    </Stack>
  );
}
