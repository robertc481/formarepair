# FORMA Surface Repair

Commercial website for localized hard-surface repair in Poznań.

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` before testing inquiry delivery. Without Resend credentials the form runs in documented development mode and does not send email.

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## GitHub Pages preview

```bash
pnpm build:pages
```

The static export is written to `out/`. GitHub Actions publishes that folder after a push to `master`.
