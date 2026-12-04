"use client";
/* eslint-disable i18n/no-untranslated-text */

import { FieldLabel, useField } from "@payloadcms/ui";
import { DynamicIcon, iconNames, type IconName } from "lucide-react/dynamic";
import type { TextFieldClientComponent } from "payload";
import { useMemo, useState } from "react";

const MAX_RESULTS = 80;

export const IconPickerField: TextFieldClientComponent = ({ field, path }) => {
  const { value, setValue, showError, errorMessage } = useField<string>({ path });
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/\s+/g, "-");
    return (q ? iconNames.filter((n) => n.includes(q)) : iconNames).slice(0, MAX_RESULTS);
  }, [query]);

  return (
    <div className="field-type">
      <FieldLabel label={field.label} required={field.required} path={path} />

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
        {value ? (
          <>
            <DynamicIcon name={value as IconName} size={28} />
            <code>{value}</code>
            <button
              type="button"
              className="btn btn--style-secondary btn--size-small"
              onClick={() => setValue(null)}
            >
              Rimuovi
            </button>
          </>
        ) : (
          <span style={{ opacity: 0.6 }}>Nessuna icona selezionata</span>
        )}
      </div>

      <input
        type="search"
        placeholder="Cerca un'icona (in inglese: school, book, bus…)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 8 }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(72px, 1fr))",
          gap: 6,
          maxHeight: 280,
          overflowY: "auto",
        }}
      >
        {results.map((name) => (
          <button
            key={name}
            type="button"
            title={name}
            onClick={() => setValue(name)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              padding: 8,
              cursor: "pointer",
              fontSize: 10,
              overflow: "hidden",
              border: `1px solid ${name === value ? "var(--theme-success-500)" : "var(--theme-elevation-150)"}`,
              background: name === value ? "var(--theme-success-100)" : "var(--theme-elevation-50)",
            }}
          >
            <DynamicIcon name={name} size={22} />
            <span style={{ maxWidth: "100%", textOverflow: "ellipsis", overflow: "hidden" }}>
              {name}
            </span>
          </button>
        ))}
      </div>

      {showError && <div style={{ color: "var(--theme-error-500)" }}>{errorMessage}</div>}
    </div>
  );
};
