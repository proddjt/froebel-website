import { Anchor, Title } from "@mantine/core";
import NextLink from "next/link";

export default function NavLink({ link, label }: { link: string; label: string }) {
  return (
    <>
      <Anchor component={NextLink} href={link} style={{ whiteSpace: "nowrap" }} aria-label={label}>
        <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
          {label}
        </Title>
      </Anchor>
    </>
  );
}
