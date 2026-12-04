"use client";

import { useState } from "react";
import {
  Box,
  type FloatingPosition,
  Menu,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import {
  Award,
  Baby,
  Backpack,
  Briefcase,
  Building2,
  Bus,
  Compass,
  GraduationCap,
  Home,
  LayoutGrid,
  type LucideIcon,
  MapPin,
  MessagesSquare,
  School,
  Target,
} from "lucide-react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

// ============================================================================
// 1. CONFIGURAZIONE DEI SOTTOMENU (modifica qui voci, icone o link)
// ============================================================================

type MenuItemConfig = {
  label: string;
  href: string;
  Icon: LucideIcon;
};

const didatticaItems: MenuItemConfig[] = [
  { label: "Asilo Nido", href: "/didattica/nido", Icon: Baby },
  { label: "Infanzia", href: "/didattica/infanzia", Icon: Backpack },
  { label: "Primaria", href: "/didattica/primaria", Icon: School },
];

const extraItems: MenuItemConfig[] = [
  { label: "PN", href: "/extra/pn", Icon: GraduationCap },
  { label: "PON", href: "/extra/pon", Icon: Award },
  { label: "PNRR", href: "/extra/pnrr", Icon: Target },
  { label: "Gite", href: "/extra/gite", Icon: Bus },
];

const schoolItems: MenuItemConfig[] = [
  { label: "La Struttura", href: "/struttura", Icon: Building2 },
  { label: "Dove Siamo", href: "/dove-siamo", Icon: MapPin },
  { label: "Lavora con noi", href: "/lavora-con-noi", Icon: Briefcase },
];

// ============================================================================
// 2. CONTENUTO VISIVO DI UNA TAB (icona sopra + etichetta corta sotto)
// ============================================================================

function TabContent({ label, Icon, active }: { label: string; Icon: LucideIcon; active: boolean }) {
  return (
    <Stack
      align="center"
      justify="center"
      gap={3}
      py={8}
      px={2}
      mih={52}
      bdrs="xl"
      bg={active ? "var(--mantine-primary-color-light)" : "transparent"}
      c={active ? "var(--mantine-primary-color-filled)" : "var(--mantine-color-dimmed)"}
      style={{ transition: "background-color 150ms ease, color 150ms ease" }}
    >
      <Icon size={20} strokeWidth={active ? 2.2 : 1.75} aria-hidden />
      <Text fz={10.5} fw={active ? 800 : 600} lh={1} truncate="end">
        {label}
      </Text>
    </Stack>
  );
}

// ============================================================================
// 3. TAB CON LINK DIRETTO (es. Home, Contatti)
// ============================================================================

function NavLinkTab({
  label,
  Icon,
  href,
  active,
}: {
  label: string;
  Icon: LucideIcon;
  href: string;
  active: boolean;
}) {
  return (
    <UnstyledButton
      component={NextLink}
      href={href}
      aria-current={active ? "page" : undefined}
      style={{ display: "block", width: "100%" }}
    >
      <TabContent label={label} Icon={Icon} active={active} />
    </UnstyledButton>
  );
}

// ============================================================================
// 4. TAB CON PICCOLO MENU POPOVER VERSO L'ALTO (come MenuDropdown della Navbar)
// ============================================================================

function NavMenuTab({
  label,
  menuTitle,
  Icon,
  items,
  active,
  opened,
  onOpenChange,
  pathname,
  position = "top",
}: {
  label: string;
  menuTitle: string;
  Icon: LucideIcon;
  items: MenuItemConfig[];
  active: boolean;
  opened: boolean;
  onOpenChange: (isOpen: boolean) => void;
  pathname: string;
  position?: FloatingPosition;
}) {
  return (
    <Menu
      opened={opened}
      onChange={onOpenChange}
      position={position}
      floatingStrategy="fixed"
      offset={14}
      shadow="md"
      radius="lg"
      width={200}
      zIndex={200}
      middlewares={{ shift: { padding: 12 }, flip: false }}
    >
      {/* Pulsante nella Floating Pill che apre/chiude il piccolo sottomenu */}
      <Menu.Target>
        <UnstyledButton type="button" style={{ display: "block", width: "100%" }}>
          <TabContent label={label} Icon={Icon} active={active} />
        </UnstyledButton>
      </Menu.Target>

      {/* Piccolo dropdown compatto sopra la pillola (stesso stile vetro satinato) */}
      <Menu.Dropdown
        p="xs"
        style={{
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          background: "color-mix(in srgb, var(--mantine-color-body) 92%, transparent)",
          border: "1px solid var(--mantine-color-default-border)",
        }}
      >
        <Menu.Label fz="xs" fw={800} tt="uppercase" c="var(--mantine-primary-color-filled)">
          {menuTitle}
        </Menu.Label>

        {items.map(({ label: itemLabel, href, Icon: ItemIcon }) => {
          const isCurrent = pathname === href;
          return (
            <Menu.Item
              key={href}
              component={NextLink}
              href={href}
              leftSection={<ItemIcon size={18} strokeWidth={1.75} aria-hidden />}
              fz="sm"
              fw={isCurrent ? 800 : 600}
              py="xs"
              px="sm"
              bdrs="md"
              bg={isCurrent ? "var(--mantine-primary-color-light)" : undefined}
              c={isCurrent ? "var(--mantine-primary-color-filled)" : undefined}
            >
              {itemLabel}
            </Menu.Item>
          );
        })}
      </Menu.Dropdown>
    </Menu>
  );
}

// ============================================================================
// 5. COMPONENTE PRINCIPALE: BOTTOM NAVIGATION "FLOATING PILL" (5 TAB)
// ============================================================================

type OpenMenuKey = "didattica" | "extra" | "school" | null;

export default function BottomNavigation() {
  // Legge l'URL corrente per evidenziare automaticamente la tab attiva
  const pathname = usePathname();

  // Un solo stato centrale per sapere quale dropdown è aperto:
  // finché un menu è aperto, spegne la tab della pagina corrente così resta attiva UNA sola icona
  const [openMenu, setOpenMenu] = useState<OpenMenuKey>(null);

  // Evita che la chiusura di un menu appena sostituito azzeri quello nuovo appena cliccato
  const handleMenuChange = (key: Exclude<OpenMenuKey, null>) => (isOpen: boolean) => {
    setOpenMenu((current) => (isOpen ? key : current === key ? null : current));
  };

  const isHome = openMenu === null && (pathname === "/home" || pathname === "/");
  const isDidattica =
    openMenu === "didattica" || (openMenu === null && pathname.startsWith("/didattica"));
  const isExtra = openMenu === "extra" || (openMenu === null && pathname.startsWith("/extra"));
  const isContatti = openMenu === null && pathname.startsWith("/contatti");
  const isSchool =
    openMenu === "school" ||
    (openMenu === null &&
      (pathname.startsWith("/struttura") ||
        pathname.startsWith("/dove-siamo") ||
        pathname.startsWith("/lavora-con-noi")));

  return (
    /* Wrapper fisso in basso: pointerEvents="none" lascia cliccabile lo spazio attorno alla pillola */
    <Box
      component="nav"
      aria-label="Navigazione mobile"
      pos="fixed"
      bottom={0}
      left={0}
      right={0}
      px="sm"
      pb="max(14px, env(safe-area-inset-bottom))"
      style={{ zIndex: 100, pointerEvents: "none" }}
    >
      {/* Pillola galleggiante stile iOS con effetto vetro satinato identico a Navbar.tsx */}
      <Paper
        radius="xl"
        shadow="md"
        p={5}
        maw={480}
        mx="auto"
        style={{
          pointerEvents: "auto",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          background: "color-mix(in srgb, var(--mantine-color-body) 85%, transparent)",
          border: "1px solid var(--mantine-color-default-border)",
        }}
      >
        {/* 5 icone principali equidistanziate */}
        <SimpleGrid cols={5} spacing={2}>
          <NavLinkTab label="Home" Icon={Home} href="/home" active={isHome} />

          <NavMenuTab
            label="Didattica"
            menuTitle="Didattica"
            Icon={GraduationCap}
            items={didatticaItems}
            active={isDidattica}
            opened={openMenu === "didattica"}
            onOpenChange={handleMenuChange("didattica")}
            pathname={pathname}
            position="top-start"
          />

          <NavMenuTab
            label="Extra"
            menuTitle="Attività Extra"
            Icon={Compass}
            items={extraItems}
            active={isExtra}
            opened={openMenu === "extra"}
            onOpenChange={handleMenuChange("extra")}
            pathname={pathname}
            position="top"
          />

          <NavLinkTab label="Contatti" Icon={MessagesSquare} href="/contatti" active={isContatti} />

          <NavMenuTab
            label="Altro"
            menuTitle="La Scuola"
            Icon={LayoutGrid}
            items={schoolItems}
            active={isSchool}
            opened={openMenu === "school"}
            onOpenChange={handleMenuChange("school")}
            pathname={pathname}
            position="top-end"
          />
        </SimpleGrid>
      </Paper>
    </Box>
  );
}
