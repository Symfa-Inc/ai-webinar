# ai-webinar

A web presentation for sales and account teams explaining how Symfa uses AI to deliver software faster and safer.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint + Prettier
- Husky + lint-staged
- pnpm

## Getting started

Install dependencies and start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

- `pnpm dev` starts the local dev server
- `pnpm lint` runs ESLint
- `pnpm lint:fix` runs ESLint with fixes
- `pnpm format` formats the repo with Prettier
- `pnpm format:check` checks formatting
- `pnpm build` creates a production build

## Source material

The repository currently includes:

- `presentation.pdf`
- `slide-speech.pdf`

## CI

GitHub Actions runs formatting checks, linting, and production build validation on push and pull requests to `main`.
