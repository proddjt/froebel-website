import AppHeader from "@/components/layout/AppHeader";
import { Container } from "@mantine/core";
import { ReactNode } from "react";

export default async function PageShell({
  children,
  title,
  centered = false,
}: {
  children: ReactNode;
  title: string;
  centered?: boolean;
}) {
  return (
    <>
      <AppHeader title={title} />
      <Container
        size="xl"
        w="100%"
        py={{ base: "md", md: "xl" }}
        my={centered ? "auto" : undefined}
      >
        {children}
      </Container>
    </>
  );
}
