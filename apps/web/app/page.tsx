import { Activity, Database, Dumbbell, Server, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

type ApiHealth =
  | {
      ok: true;
      service: string;
      timestamp: string;
    }
  | {
      ok: false;
      error: string;
    };

async function getApiHealth(): Promise<ApiHealth> {
  const apiUrl = process.env.API_URL ?? "http://localhost:4000";

  try {
    const response = await fetch(`${apiUrl}/health`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `API returned ${response.status}`,
      };
    }

    return response.json();
  } catch {
    return {
      ok: false,
      error: "API server is not reachable",
    };
  }
}

const stackCards: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Web",
    description: "Next.js 16 workspace",
    icon: Activity,
  },
  {
    title: "API",
    description: "Express health routes",
    icon: Server,
  },
  {
    title: "Data",
    description: "Prisma + PostgreSQL",
    icon: Database,
  },
];

export default async function Home() {
  const apiHealth = await getApiHealth();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10">
        <header className="flex items-center justify-between border-b pb-5">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Dumbbell className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Personal Workout Tracker
              </p>
              <h1 className="text-2xl font-semibold tracking-normal">
                FitTrack Monorepo
              </h1>
            </div>
          </div>
          <Button asChild>
            <a href="/dashboard">Dashboard</a>
          </Button>
        </header>

        <div className="grid flex-1 content-center gap-6 py-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase text-muted-foreground">
                Next.js + Express + Prisma + PostgreSQL + Redis
              </p>
              <h2 className="max-w-3xl text-5xl font-semibold tracking-normal text-balance">
                A full-stack foundation for tracking workouts, goals, health,
                and nutrition.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                The web app now lives in its own workspace and talks to a
                separate Express API. Prisma owns database access from a shared
                package, while Redis is wired into the API layer.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {stackCards.map(({ title, description, icon: Icon }) => (
                <div
                  className="rounded-lg border bg-card p-4 text-card-foreground"
                  key={title}
                >
                  <Icon className="mb-4 size-5 text-muted-foreground" />
                  <h3 className="font-medium">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-lg border bg-card p-5 text-card-foreground">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">API status</h2>
                <p className="text-sm text-muted-foreground">
                  Express server health check
                </p>
              </div>
              <div
                className={`flex size-10 items-center justify-center rounded-lg ${
                  apiHealth.ok
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-destructive/10 text-destructive"
                }`}
              >
                <Zap className="size-5" />
              </div>
            </div>

            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between gap-4 border-t pt-4">
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium">
                  {apiHealth.ok ? "Online" : "Offline"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-t pt-4">
                <dt className="text-muted-foreground">Service</dt>
                <dd className="font-medium">
                  {apiHealth.ok ? apiHealth.service : "Unavailable"}
                </dd>
              </div>
              <div className="border-t pt-4">
                <dt className="text-muted-foreground">
                  {apiHealth.ok ? "Checked at" : "Message"}
                </dt>
                <dd className="mt-1 break-words font-medium">
                  {apiHealth.ok ? apiHealth.timestamp : apiHealth.error}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  );
}
