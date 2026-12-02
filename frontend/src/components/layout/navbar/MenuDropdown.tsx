import { Anchor, Flex, Menu, Title } from "@mantine/core";
import { ChevronDown, LucideIcon } from "lucide-react";
import NextLink from "next/link";

type MenuDropdownProps = {
  dropdownTitle: string;
  dropdownItems: DropdownItem[];
};

type DropdownItem = {
  itemLabel: string;
  IconItem: LucideIcon;
};

export default function MenuDropdown({ dropdownTitle, dropdownItems }: MenuDropdownProps) {
  return (
    <Menu
      trigger="click-hover"
      openDelay={100}
      closeDelay={100}
      shadow="md"
      width={230}
      offset={12}
      radius="md"
    >
      <Menu.Target>
        <Anchor type="button" style={{ whiteSpace: "nowrap" }}>
          <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
            <Flex justify={"center"} align={"center"}>
              {dropdownTitle} <ChevronDown strokeWidth={1.5} size={18} aria-hidden />
            </Flex>
          </Title>
        </Anchor>
      </Menu.Target>

      <Menu.Dropdown p="xs">
        {dropdownItems.map((item, i) => (
          <Menu.Item
            key={i}
            component={NextLink}
            href={`/didattica/${item.itemLabel.toLocaleLowerCase()}`}
            leftSection={<item.IconItem strokeWidth={1.75} size={20} aria-hidden />}
            fz="md"
            fw={600}
            py="sm"
            px="md"
          >
            {item.itemLabel}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
