import { prisma } from "@fittrack/db";
import { createWorkoutSchema, updateWorkoutSchema } from "@fittrack/shared";
import { Router } from "express";
import { ZodError } from "zod";

export const workoutRouter = Router();

workoutRouter.get("/", async (_request, response, next) => {
  try {
    const workouts = await prisma.workout.findMany({
      orderBy: {
        date: "desc",
      },
    });

    response.json({
      ok: true,
      workouts,
    });
  } catch (error) {
    next(error);
  }
});

workoutRouter.get("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;

    const workout = await prisma.workout.findUnique({
      where: {
        id,
      },
    });

    if (!workout) {
      response.status(404).json({
        ok: false,
        error: "Workout not found",
      });
      return;
    }

    response.json({
      ok: true,
      workout,
    });
  } catch (error) {
    next(error);
  }
});

workoutRouter.get("/user/:userId", async (request, response, next) => {
  try {
    const { userId } = request.params;
    
    const workouts = await prisma.workout.findMany({
      where: {
        userId,
      },
      orderBy: {
        date: "desc",
      },
    });

    response.json({
      ok: true,
      workouts,
    });
  } catch (error) {
    next(error);
  }
});

workoutRouter.post("/", async (request, response, next) => {
  try {
    const input = createWorkoutSchema.parse(request.body);

    const workout = await prisma.workout.create({
      data: {
        name: input.name,
        userId: input.userId,
        date: new Date(input.date),
        durationMinutes: input.durationMinutes,
        notes: input.notes,
      },
    });

    response.status(201).json({
      ok: true,
      message: "Workout created successfully",
      workout,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        ok: false,
        error: "Invalid workout payload",
        issues: error.issues,
      });
      return;
    }

    next(error);
  }
});

workoutRouter.delete("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;
    await prisma.workout.delete({
      where: {
        id,
      },
    });

    response.json({
      ok: true,
      message: "Workout deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

workoutRouter.patch("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;
    const input = updateWorkoutSchema.parse(request.body);

    const workout = await prisma.workout.update({
      where: {
        id,
      },
      data: {
        name: input.name,
        date: input.date ? new Date(input.date) : undefined,
        durationMinutes: input.durationMinutes,
        notes: input.notes,
      },
    });

    response.json({
      ok: true,
      message: "Workout updated successfully",
      workout,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        ok: false,
        error: "Invalid workout payload",
        issues: error.issues,
      });
      return;
    }

    if (
      error instanceof Error &&
      "code" in error &&
      error.code === "P2025"
    ) {
      response.status(404).json({
        ok: false,
        error: "Workout not found",
      });
      return;
    }

    next(error);
  }
});
