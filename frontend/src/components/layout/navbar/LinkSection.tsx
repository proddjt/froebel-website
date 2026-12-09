import { Box, Flex } from "@mantine/core";
import MenuDropdown from "./MenuDropdown";
import NavLink from "./NavLink";
import { routes } from "@/data/routes";

export default function LinkSection() {
  return (
    <Box visibleFrom="md">
      <Flex gap="lg" align="center" justify="center" wrap="nowrap">
        {routes.map((route) => {
          if (route.children) {
            return (
              <MenuDropdown
                key={route.label}
                dropdownTitle={route.label}
                dropdownItems={route.children.map((child) => ({
                  itemLabel: child.label,
                  IconItem: child.Icon!,
                  href: child.href!,
                }))}
              />
            );
          } else {
            return <NavLink key={route.label} label={route.label} link={route.href!} />;
          }
        })}
      </Flex>
    </Box>
  );
}
