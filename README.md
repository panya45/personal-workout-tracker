# Personal Workout Tracker

FitTrack is organized as an npm workspace monorepo with a Next.js web app,
an Express API, a Prisma database package, and shared schemas/types.

## Stack

- Frontend: Next.js 16, React 19, Tailwind CSS, shadcn/ui
- Backend: Node.js, Express
- Database: PostgreSQL
- ORM: Prisma 7
- Cache/session: Redis
- Local infra: Docker Compose

## Structure

```txt
apps/
  web/       Next.js frontend
  api/       Express API server
packages/
  db/        Prisma schema, generated client, database helpers
  shared/    shared Zod schemas and TypeScript types
infra/
  docker-compose.yml
```

## Local Development

Create a local env file from the example values:

```bash
cp .env.example .env
```

Start PostgreSQL and Redis:

```bash
docker compose -f infra/docker-compose.yml up -d
```

Install dependencies and generate the Prisma client:

```bash
npm install
npm run db:generate
```

Run both apps:

```bash
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:4000
- API health: http://localhost:4000/health
- Database health: http://localhost:4000/health/db
- Redis health: http://localhost:4000/health/redis
