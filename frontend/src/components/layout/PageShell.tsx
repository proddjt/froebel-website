import AppHeader from "@/components/layout/AppHeader";
import { Container } from "@mantine/core";
import { ReactNode } from "react";

export default async function PageShell({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <>
      <AppHeader title={title} />
      <Container size="xl" py={{ base: "md", md: "xl" }}>
        {children}
      </Container>
    </>
  );
}
