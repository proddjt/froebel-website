/**
 * Generates src/types/supabase/database.generated.ts from src/types/supabase/supabase.yml.
 *
 *   npm run types:supabase          write the file
 *   npm run types:supabase -- --check   fail if the file is out of date (CI)
 *
 * The output is a supabase-js compatible `Database` type (same shape as `supabase gen types`)
 * plus named aliases (`Appointment`, `AppointmentInsert`, …), format aliases and
 * `FormatPatterns`/`Constants` for runtime use. See docs/frontend.md § 8.
 */
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { format, resolveConfig } from "prettier";
import { parse } from "yaml";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "src/types/supabase/supabase.yml");
const TARGET = path.join(ROOT, "src/types/supabase/database.generated.ts");

// ── Spec types ──────────────────────────────────────────────────────────────

type FormatSpec = { description?: string; pattern?: string; example?: unknown };
type ColumnSpec = {
  type: string;
  nullable?: boolean;
  identity?: boolean;
  default?: string;
  format?: string;
  description?: string;
  example?: unknown;
  references?: string;
  foreignKeyName?: string;
};
type RelationSpec = { typeName: string; description?: string; columns: Record<string, ColumnSpec> };
type EnumSpec = { typeName: string; description?: string; values: Record<string, string | null> };
type SchemaSpec = {
  enums?: Record<string, EnumSpec>;
  tables?: Record<string, RelationSpec>;
  views?: Record<string, RelationSpec>;
};
type Spec = {
  postgrestVersion: string;
  formats?: Record<string, FormatSpec>;
  schemas: Record<string, SchemaSpec>;
};

// ── Validation ──────────────────────────────────────────────────────────────

const errors: string[] = [];
const fail = (where: string, message: string) => errors.push(`${where}: ${message}`);

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function checkKeys(where: string, value: unknown, allowed: string[], required: string[] = []) {
  if (!isObject(value)) return fail(where, "must be a map");
  for (const key of Object.keys(value)) {
    if (!allowed.includes(key))
      fail(where, `unknown key "${key}" (allowed: ${allowed.join(", ")})`);
  }
  for (const key of required) {
    if (value[key] === undefined) fail(where, `missing "${key}"`);
  }
}

const PG_TYPES: Record<string, string> = {
  smallint: "number",
  int2: "number",
  integer: "number",
  int: "number",
  int4: "number",
  bigint: "number",
  int8: "number",
  real: "number",
  float4: "number",
  "double precision": "number",
  float8: "number",
  numeric: "number",
  text: "string",
  varchar: "string",
  "character varying": "string",
  char: "string",
  uuid: "string",
  date: "string",
  time: "string",
  timestamp: "string",
  timestamptz: "string",
  interval: "string",
  boolean: "boolean",
  bool: "boolean",
  json: "Json",
  jsonb: "Json",
};

const IDENTIFIER = /^[A-Za-z_][A-Za-z0-9_]*$/;

function validate(spec: unknown): asserts spec is Spec {
  checkKeys(
    "root",
    spec,
    ["postgrestVersion", "formats", "schemas"],
    ["postgrestVersion", "schemas"],
  );
  if (!isObject(spec)) return;

  const formats = (spec.formats ?? {}) as Record<string, unknown>;
  for (const [name, f] of Object.entries(formats)) {
    const where = `formats.${name}`;
    if (!IDENTIFIER.test(name)) fail(where, "name must be a valid TS identifier");
    checkKeys(where, f, ["description", "pattern", "example"]);
    if (isObject(f) && typeof f.pattern === "string") {
      try {
        new RegExp(f.pattern);
      } catch (e) {
        fail(where, `invalid pattern: ${(e as Error).message}`);
      }
    }
  }

  const typeNames = new Set<string>(Object.keys(formats));
  const claimName = (where: string, name: unknown) => {
    if (typeof name !== "string" || !IDENTIFIER.test(name)) {
      return fail(where, "typeName must be a valid TS identifier");
    }
    for (const n of [name, `${name}Insert`, `${name}Update`]) {
      if (typeNames.has(n)) fail(where, `type name "${n}" is already used`);
      typeNames.add(n);
    }
  };

  if (!isObject(spec.schemas)) return;
  for (const [schemaName, schema] of Object.entries(spec.schemas)) {
    const sw = `schemas.${schemaName}`;
    checkKeys(sw, schema, ["enums", "tables", "views"]);
    if (!isObject(schema)) continue;
    const enums = (schema.enums ?? {}) as Record<string, unknown>;
    const tables = (schema.tables ?? {}) as Record<string, unknown>;

    for (const [name, e] of Object.entries(enums)) {
      const where = `${sw}.enums.${name}`;
      checkKeys(where, e, ["typeName", "description", "values"], ["typeName", "values"]);
      if (!isObject(e)) continue;
      claimName(where, e.typeName);
      if (!isObject(e.values) || Object.keys(e.values).length === 0) {
        fail(where, "values must be a non-empty map VALUE: description");
      }
    }

    for (const kind of ["tables", "views"] as const) {
      for (const [name, rel] of Object.entries((schema[kind] ?? {}) as Record<string, unknown>)) {
        const where = `${sw}.${kind}.${name}`;
        checkKeys(where, rel, ["typeName", "description", "columns"], ["typeName", "columns"]);
        if (!isObject(rel)) continue;
        claimName(where, rel.typeName);
        if (!isObject(rel.columns)) continue;

        for (const [colName, col] of Object.entries(rel.columns)) {
          const cw = `${where}.columns.${colName}`;
          const allowed = [
            "type",
            "nullable",
            "identity",
            "default",
            "format",
            "description",
            "example",
          ];
          if (kind === "tables") allowed.push("references", "foreignKeyName");
          checkKeys(cw, col, allowed, ["type"]);
          if (!isObject(col)) continue;

          const base = String(col.type).replace(/\[\]$/, "");
          if (!(base in PG_TYPES) && !(base in enums)) {
            fail(
              cw,
              `unknown type "${col.type}" (not a known Postgres type nor an enum of ${schemaName})`,
            );
          }
          if (col.format !== undefined && !(String(col.format) in formats)) {
            fail(cw, `unknown format "${col.format}"`);
          }
          for (const flag of ["nullable", "identity"]) {
            if (col[flag] !== undefined && typeof col[flag] !== "boolean")
              fail(cw, `${flag} must be true/false`);
          }
          if (col.references !== undefined) {
            const [refTable, refCol, ...rest] = String(col.references).split(".");
            const target = tables[refTable];
            if (
              rest.length ||
              !refCol ||
              !isObject(target) ||
              !isObject(target.columns) ||
              !(refCol in target.columns)
            ) {
              fail(
                cw,
                `references "${col.references}" is not an existing table.column of ${schemaName}`,
              );
            }
          }
        }
      }
    }
  }
}

// ── Rendering ───────────────────────────────────────────────────────────────

const key = (name: string) => (IDENTIFIER.test(name) ? name : JSON.stringify(name));

function jsdoc(lines: (string | undefined | false)[], indent = ""): string {
  const text = lines
    .filter((l): l is string => typeof l === "string" && l.length > 0)
    .flatMap((l) => l.split("\n"))
    .map((l) => l.replaceAll("*/", "*\\/"));
  if (text.length === 0) return "";
  if (text.length === 1) return `${indent}/** ${text[0]} */\n`;
  return `${indent}/**\n${text.map((l) => `${indent} * ${l}`).join("\n")}\n${indent} */\n`;
}

function render(spec: Spec): string {
  const formats = spec.formats ?? {};
  const out: string[] = [];

  out.push(
    "// Generated by scripts/generate-supabase-types.ts from src/types/supabase/supabase.yml.",
    "// Do not edit by hand: edit supabase.yml and run `npm run types:supabase`.",
    "",
    "export type Json =",
    "  | string | number | boolean | null",
    "  | { [key: string]: Json | undefined }",
    "  | Json[];",
    "",
    "// ── Formats ──",
    "",
  );

  for (const [name, f] of Object.entries(formats)) {
    out.push(
      jsdoc([
        f.description,
        f.pattern && `Pattern: \`${f.pattern}\``,
        f.example !== undefined && `@example ${JSON.stringify(f.example)}`,
      ]) + `export type ${name} = string;`,
      "",
    );
  }
  const patterns = Object.entries(formats).filter(([, f]) => f.pattern);
  out.push(
    "/** Regexes of the formats that define a `pattern`, for runtime validation. */",
    "export const FormatPatterns = {",
    ...patterns.map(([name, f]) => `  ${name}: new RegExp(${JSON.stringify(f.pattern)}),`),
    "} as const;",
    "",
  );

  // Database type
  const aliases: string[] = [];
  out.push("// ── Database (supabase-js) ──", "", "export type Database = {");
  out.push(
    "  __InternalSupabase: {",
    `    PostgrestVersion: ${JSON.stringify(spec.postgrestVersion)};`,
    "  };",
  );

  for (const [schemaName, schema] of Object.entries(spec.schemas)) {
    const enums = schema.enums ?? {};
    const enumRef = (name: string) =>
      `Database[${JSON.stringify(schemaName)}]["Enums"][${JSON.stringify(name)}]`;

    const tsType = (col: ColumnSpec) => {
      const isArray = col.type.endsWith("[]");
      const base = col.type.replace(/\[\]$/, "");
      let t = base in enums ? enumRef(base) : (col.format ?? PG_TYPES[base]);
      if (isArray) t = base in enums ? `(${t})[]` : `${t}[]`;
      return col.nullable ? `${t} | null` : t;
    };
    const colDoc = (col: ColumnSpec, indent: string) =>
      jsdoc(
        [
          col.description,
          col.format &&
            formats[col.format]?.description &&
            `Format: ${formats[col.format].description}`,
          col.identity && "Generated (identity).",
          col.default !== undefined && `@default ${col.default}`,
          col.example !== undefined && `@example ${JSON.stringify(col.example)}`,
        ],
        indent,
      );
    const columns = (rel: RelationSpec, mode: "Row" | "Insert" | "Update", indent: string) =>
      Object.entries(rel.columns)
        .map(([name, col]) => {
          const optional =
            mode === "Update" ||
            (mode === "Insert" && (col.nullable || col.identity || col.default !== undefined));
          return `${colDoc(col, indent)}${indent}${key(name)}${optional ? "?" : ""}: ${tsType(col)};`;
        })
        .join("\n");
    const relationships = (relName: string, rel: RelationSpec, indent: string) => {
      const fks = Object.entries(rel.columns).filter(([, c]) => c.references);
      if (fks.length === 0) return "[]";
      const items = fks.map(([name, c]) => {
        const [refTable, refCol] = c.references!.split(".");
        return [
          `${indent}  {`,
          `${indent}    foreignKeyName: ${JSON.stringify(c.foreignKeyName ?? `${relName}_${name}_fkey`)};`,
          `${indent}    columns: [${JSON.stringify(name)}];`,
          `${indent}    isOneToOne: false;`,
          `${indent}    referencedRelation: ${JSON.stringify(refTable)};`,
          `${indent}    referencedColumns: [${JSON.stringify(refCol)}];`,
          `${indent}  },`,
        ].join("\n");
      });
      return `[\n${items.join("\n")}\n${indent}]`;
    };

    const s = JSON.stringify(schemaName);
    out.push(`  ${key(schemaName)}: {`, "    Tables: {");
    for (const [name, rel] of Object.entries(schema.tables ?? {})) {
      const i = "        ";
      out.push(
        jsdoc([rel.description], "      ") + `      ${key(name)}: {`,
        `${i}Row: {\n${columns(rel, "Row", i + "  ")}\n${i}};`,
        `${i}ComputedFields: never;`,
        `${i}Insert: {\n${columns(rel, "Insert", i + "  ")}\n${i}};`,
        `${i}Update: {\n${columns(rel, "Update", i + "  ")}\n${i}};`,
        `${i}Relationships: ${relationships(name, rel, i)};`,
        "      };",
      );
      const t = `Database[${s}]["Tables"][${JSON.stringify(name)}]`;
      aliases.push(
        jsdoc([rel.description, `Row of \`${schemaName}.${name}\`.`]) +
          `export type ${rel.typeName} = ${t}["Row"];`,
        `/** Insert payload for \`${schemaName}.${name}\`. */\nexport type ${rel.typeName}Insert = ${t}["Insert"];`,
        `/** Update payload for \`${schemaName}.${name}\`. */\nexport type ${rel.typeName}Update = ${t}["Update"];`,
      );
    }
    out.push("    };", "    Views: {");
    for (const [name, rel] of Object.entries(schema.views ?? {})) {
      const i = "        ";
      out.push(
        jsdoc([rel.description], "      ") + `      ${key(name)}: {`,
        `${i}Row: {\n${columns(rel, "Row", i + "  ")}\n${i}};`,
        `${i}ComputedFields: never;`,
        `${i}Relationships: [];`,
        "      };",
      );
      aliases.push(
        jsdoc([rel.description, `Row of view \`${schemaName}.${name}\`.`]) +
          `export type ${rel.typeName} = Database[${s}]["Views"][${JSON.stringify(name)}]["Row"];`,
      );
    }
    out.push("    };", "    Functions: {\n      [_ in never]: never;\n    };", "    Enums: {");
    for (const [name, e] of Object.entries(enums)) {
      out.push(
        jsdoc([e.description], "      ") +
          `      ${key(name)}: ${Object.keys(e.values)
            .map((v) => JSON.stringify(v))
            .join(" | ")};`,
      );
      const valueDocs = Object.entries(e.values).map(([v, d]) => `- \`${v}\`${d ? `: ${d}` : ""}`);
      aliases.push(
        jsdoc([e.description, ...valueDocs]) + `export type ${e.typeName} = ${enumRef(name)};`,
      );
    }
    out.push("    };", "    CompositeTypes: {\n      [_ in never]: never;\n    };", "  };");
  }
  out.push("};", "", "// ── Named types ──", "", aliases.join("\n\n"), "");

  // Constants
  out.push(
    "// ── Runtime constants ──",
    "",
    "/** Enum values (same order as in Postgres) and their descriptions. */",
    "export const Constants = {",
  );
  for (const [schemaName, schema] of Object.entries(spec.schemas)) {
    out.push(`  ${key(schemaName)}: {`, "    Enums: {");
    for (const [name, e] of Object.entries(schema.enums ?? {})) {
      out.push(
        `      ${key(name)}: [${Object.keys(e.values)
          .map((v) => JSON.stringify(v))
          .join(", ")}],`,
      );
    }
    out.push("    },", "    EnumDescriptions: {");
    for (const [name, e] of Object.entries(schema.enums ?? {})) {
      out.push(
        `      ${key(name)}: {`,
        ...Object.entries(e.values).map(
          ([v, d]) => `        ${key(v)}: ${JSON.stringify(d ?? "")},`,
        ),
        "      },",
      );
    }
    out.push("    },", "  },");
  }
  out.push("} as const;", "");

  return out.join("\n");
}

// ── Main ────────────────────────────────────────────────────────────────────

const check = process.argv.includes("--check");
const rel = (p: string) => path.relative(ROOT, p);

let spec: unknown;
try {
  spec = parse(readFileSync(SOURCE, "utf8"));
} catch (e) {
  console.error(`${rel(SOURCE)}: ${(e as Error).message}`);
  process.exit(1);
}
validate(spec);
if (errors.length > 0) {
  console.error(
    `${rel(SOURCE)} has ${errors.length} error(s):\n${errors.map((e) => `  - ${e}`).join("\n")}`,
  );
  process.exit(1);
}

const prettierConfig = (await resolveConfig(TARGET)) ?? {};
const output = await format(render(spec), { ...prettierConfig, filepath: TARGET });

if (check) {
  let current = "";
  try {
    current = readFileSync(TARGET, "utf8");
  } catch {}
  if (current !== output) {
    console.error(`${rel(TARGET)} is out of date: run \`npm run types:supabase\`.`);
    process.exit(1);
  }
  console.log(`${rel(TARGET)} is up to date.`);
} else {
  writeFileSync(TARGET, output);
  console.log(`Wrote ${rel(TARGET)}.`);
}
