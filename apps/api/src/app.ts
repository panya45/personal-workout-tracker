import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import { env } from "./lib/env.js";
import { healthRouter } from "./routes/health.js";
import { workoutRouter } from "./routes/workouts.js";
import { userRouter } from "./routes/users.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json());
app.use(cookieParser());

app.use("/health", healthRouter);

app.use("/workouts", workoutRouter);

app.use("/users", userRouter);

app.use((_request, response) => {
  response.status(404).json({
    ok: false,
    error: "Not found",
  });
});

app.use(
  (
    error: unknown,
    _request: express.Request,
    response: express.Response,
    _next: express.NextFunction,
  ) => {
    const message =
      error instanceof Error ? error.message : "Unexpected server error";

    response.status(500).json({
      ok: false,
      error: message,
    });
  },
);
