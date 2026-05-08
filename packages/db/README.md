# @fittrack/db

Prisma-owned database package for FitTrack.

The Prisma schema lives in `prisma/schema.prisma`. The generated Prisma client
is written to `src/generated/prisma` and ignored by git.

## Scripts

- `npm run db:generate -w packages/db`
- `npm run db:migrate -w packages/db`
- `npm run db:studio -w packages/db`
