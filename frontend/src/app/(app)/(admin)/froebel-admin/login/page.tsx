import { Center, Image, Stack, Title } from "@mantine/core";
import type { Metadata } from "next";
import NextImage from "next/image";
import { Suspense } from "react";
import logo from "@/../public/assets/logo.jpg";
import LoginForm from "@/components/admin-page/LoginForm";

export const metadata: Metadata = {
  title: "Accesso staff",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Center component="main" flex={1} w="100%" p="md">
      <Stack
        align="center"
        gap="0"
        bd="2px solid var(--mantine-primary-color-light-hover)"
        p="lg"
        bdrs="md"
        w="100%"
        maw={360}
      >
        <Image
          component={NextImage}
          src={logo}
          alt="Istituto Froebel Multilingue"
          w={{ base: 75, md: 130 }}
          h="auto"
          preload
        />
        <Title order={1} fz="h3" ta="center">
          Accesso staff
        </Title>
        <Suspense>
          <LoginForm />
        </Suspense>
      </Stack>
    </Center>
  );
}
