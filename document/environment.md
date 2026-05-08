personal-workout-tracker 

# STACK

Frontend: Next.js + React + Tailwind CSS
Backend: Node.js + Express
Database: PostgreSQL
ORM: Prisma
Cache/Session: Redis
DevOps: Docker + GitHub

# overview
Browser
  ↓
Next.js Web App
  ↓ HTTP API
Express API Server
  ↓
Service Layer
  ↓
Repository Layer
  ↓
Prisma ORM
  ↓
PostgreSQL

Express API Server
  ↔ Redis
