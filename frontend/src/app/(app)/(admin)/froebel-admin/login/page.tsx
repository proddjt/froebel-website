import { Center, Image, Stack, Title } from "@mantine/core";
import NextImage from "next/image";
import logo from "@/../public/assets/logo.jpg";
import LoginForm from "@/components/admin-page/LoginForm";
export default function Page() {
  return (
    <Center h="100%" w="100%">
      <Stack align="center" gap="0">
        <Image
          component={NextImage}
          src={logo}
          alt="Istituto Froebel Multilingue"
          w={130}
          h="auto"
          preload
        />
        <Title order={2}>Froebel Staff Login</Title>
        <LoginForm />
      </Stack>
    </Center>
  );
}
