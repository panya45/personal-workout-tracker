import { Redis } from "ioredis";

import { env } from "./env.js";

export const redis = new Redis(env.REDIS_URL, {
  lazyConnect: true,
  maxRetriesPerRequest: 2,
});

export async function checkRedisConnection() {
  if (redis.status === "end") {
    throw new Error("Redis connection is closed.");
  }

  if (redis.status === "wait") {
    await redis.connect();
  }

  await redis.ping();
}
