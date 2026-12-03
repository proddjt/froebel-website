import { Anchor, Image } from "@mantine/core";
import logo from "@/../public/assets/logo-clean.png";
import { site } from "@/config/site";
import NextLink from "next/link";

export default function LeftSection() {
  return (
    <Anchor
      component={NextLink}
      href="/home"
      underline="never"
      c="inherit"
      aria-label={`${site.name}: vai alla home`}
      w="fit-content"
    >
      <Image src={logo.src} alt="" h={{ base: 52, md: 72 }} w="auto" fit="contain" />
    </Anchor>
  );
}
