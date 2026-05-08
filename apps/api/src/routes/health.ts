import { checkDatabaseConnection } from "@fittrack/db";
import { Router } from "express";

import { checkRedisConnection } from "../lib/redis.js";

export const healthRouter = Router();

healthRouter.get("/", (_request, response) => {
  response.json({
    ok: true,
    service: "fittrack-api",
    timestamp: new Date().toISOString(),
  });
});

healthRouter.get("/db", async (_request, response, next) => {
  try {
    await checkDatabaseConnection();

    response.json({
      ok: true,
      service: "postgresql",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

healthRouter.get("/redis", async (_request, response, next) => {
  try {
    await checkRedisConnection();

    response.json({
      ok: true,
      service: "redis",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});
