"use client";

import { ActionIcon, Popover, Text } from "@mantine/core";
import { Info } from "lucide-react";
import { useRef, useState } from "react";

type Props = {
  notes: string | null;
  /** Who the appointment is for, for the button's accessible name. */
  name: string;
};

/** Delay before closing on mouse leave, so the pointer can move onto the dropdown. */
const CLOSE_DELAY = 150;

/**
 * Info icon showing an appointment's notes; renders nothing without notes.
 * Opens on mouse hover; a click or tap (or Enter/Space) keeps it open until
 * clicked again, Escape or a click outside. Touch has no hover, so on phones
 * it simply opens on tap.
 */
export default function AppointmentNotes({ notes, name }: Props) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const text = notes?.trim();
  if (!text) return null;

  const hoverHandlers = {
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(closeTimer.current);
      setHovered(true);
    },
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      closeTimer.current = setTimeout(() => setHovered(false), CLOSE_DELAY);
    },
  };

  return (
    <Popover
      opened={hovered || pinned}
      onDismiss={() => {
        setPinned(false);
        setHovered(false);
      }}
      width="min(320px, calc(100vw - 32px))"
      position="bottom-start"
      shadow="md"
      withArrow
    >
      <Popover.Target>
        <ActionIcon
          variant="subtle"
          size="md"
          aria-label={`Note di ${name}`}
          onClick={() => setPinned((p) => !p)}
          style={{ flexShrink: 0 }}
          {...hoverHandlers}
        >
          <Info size={16} aria-hidden />
        </ActionIcon>
      </Popover.Target>
      <Popover.Dropdown {...hoverHandlers}>
        <Text size="xs" fw={700} c="dimmed" tt="uppercase" mb={4}>
          Note
        </Text>
        <Text size="sm" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
          {text}
        </Text>
      </Popover.Dropdown>
    </Popover>
  );
}
