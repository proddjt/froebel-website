<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project context

- **Frontend:** read [`../docs/frontend.md`](../docs/frontend.md) before writing frontend code. It describes the stack, folder layout and route groups, routes, Mantine theme, where content and data come from, environment variables, generated files, conventions and known gaps. Any change to the structure, conventions or tooling must update it, including its changelog.
- **Database:** read [`../docs/database.md`](../docs/database.md) before touching Supabase, Payload collections or migrations. It describes both Supabase projects (production and dev), the `public` (Payload) and `froebel_booking` (appointments) schemas, access rules, and the change workflow. Any database change must update it, including its changelog.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
