# App

Next.js 16, TypeScript, Tailwind CSS 4, Drizzle (Postgres) and Better Auth.

## Run it

```bash
pnpm install
cp .env.example .env.local   # fill in DATABASE_URL and BETTER_AUTH_SECRET
pnpm db:migrate
pnpm dev
```

## Layout

| Path | Holds |
|---|---|
| `src/app` | Routes only. Keep pages thin |
| `src/core` | The module contract and registry |
| `src/modules/<name>` | One feature each, with a `module.ts` manifest |
| `src/modules/registry.ts` | The list of all modules |
| `src/db/schema.ts` | The list of all module tables |
| `src/db/migrations` | Generated SQL |
| `src/lib` | Shared helpers |

## Add a module

1. Create `src/modules/<name>/module.ts` and export a `defineModule` manifest whose `id` is `<name>`.
2. Add it to `src/modules/registry.ts`, after the modules it depends on.
3. If it has tables, add `src/modules/<name>/schema.ts`, export it from `src/db/schema.ts` with a relative path, then run `pnpm db:generate` and `pnpm db:migrate`.

`pnpm test` fails if a module or schema is left unregistered.

## Checks

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

`pnpm build` needs the variables in `.env.example` to be set.

After changing the Better Auth config, run `pnpm auth:generate`, then `pnpm db:generate` and `pnpm db:migrate`.
