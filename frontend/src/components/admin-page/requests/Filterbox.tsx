import { Button, CloseButton, Group, TextInput } from "@mantine/core";
import { ArrowDownNarrowWide, ArrowUpWideNarrow, Search } from "lucide-react";

export type DateOrder = "asc" | "desc";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
  order: DateOrder;
  onOrderChange: (value: DateOrder) => void;
};

export default function FilterBox({ search, onSearchChange, order, onOrderChange }: Props) {
  return (
    // Wraps on narrow screens: the search box then takes a full row.
    <Group gap="xs" w={{ base: "100%", sm: "auto" }}>
      {/* The visible text is the accessible name (it states the current order). */}
      <Button
        variant="default"
        leftSection={
          order === "asc" ? (
            <ArrowDownNarrowWide size={16} aria-hidden />
          ) : (
            <ArrowUpWideNarrow size={16} aria-hidden />
          )
        }
        onClick={() => onOrderChange(order === "asc" ? "desc" : "asc")}
      >
        {order === "asc" ? "Data crescente" : "Data decrescente"}
      </Button>
      <TextInput
        type="search"
        aria-label="Cerca richieste"
        placeholder="Nome, cognome, età o data"
        leftSection={<Search size={16} aria-hidden />}
        value={search}
        onChange={(e) => onSearchChange(e.currentTarget.value)}
        rightSection={
          search ? (
            <CloseButton
              size="sm"
              aria-label="Cancella ricerca"
              onClick={() => onSearchChange("")}
            />
          ) : null
        }
        flex={1}
        miw={200}
        maw={{ sm: 280 }}
      />
    </Group>
  );
}
