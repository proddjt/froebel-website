/**
 * Runs every CI check locally, in the same order as .github/workflows/ci.yml, and prints a
 * summary. It doesn't stop at the first failure, so one run shows everything to fix.
 *
 *   npm run check                    all checks, Next.js build included
 *   npm run check -- --skip-build    everything except the (slow) Next.js build
 *
 * Keep the list in sync with ci.yml. See docs/frontend.md § 9.
 */
import { spawnSync } from "node:child_process";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const skipBuild = process.argv.includes("--skip-build");

const steps: { name: string; command: string }[] = [
  { name: "Next.js route types", command: "npx next typegen" },
  { name: "Supabase types up to date", command: "npm run types:supabase -- --check" },
  { name: "Translations up to date", command: "npm run build:translations -- --check" },
  { name: "No unused translation keys", command: "npm run check:translations" },
  { name: "TypeScript", command: "npm run types:check" },
  { name: "Lint", command: "npm run lint" },
  { name: "Formatting", command: "npm run format:check" },
  ...(skipBuild ? [] : [{ name: "Next.js build", command: "npm run build" }]),
];

const results: { name: string; ok: boolean; seconds: number }[] = [];
for (const [i, { name, command }] of steps.entries()) {
  console.log(`\n━━ [${i + 1}/${steps.length}] ${name}: ${command}`);
  const start = performance.now();
  const { status } = spawnSync(command, {
    cwd: ROOT,
    stdio: "inherit",
    shell: true,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });
  results.push({ name, ok: status === 0, seconds: (performance.now() - start) / 1000 });
}

const failed = results.filter((r) => !r.ok);
console.log("\n━━ Summary");
for (const { name, ok, seconds } of results) {
  console.log(`  ${ok ? "✔" : "✘"} ${name} (${seconds.toFixed(1)}s)`);
}
if (skipBuild) console.log("  - Next.js build (skipped)");

if (failed.length > 0) {
  console.error(`\n${failed.length} of ${results.length} check(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${results.length} checks passed.`);
