import { z } from "zod";

export const workoutSchema = z.object({
  id: z.string(),
  name: z.string(),
  date: z.string().datetime(),
  durationMinutes: z.number().nullable(),
  notes: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const createWorkoutSchema = z.object({
  userId: z.string().min(1),
  name: z.string().min(1),
  date: z.string().datetime(),
  durationMinutes: z.number().int().positive().optional(),
  notes: z.string().optional(),
});

export const updateWorkoutSchema = createWorkoutSchema.partial().refine(
  (input) => Object.keys(input).length > 0,
  {
    message: "At least one workout field is required.",
  },
);

export const workoutResponseSchema = z.object({
  ok: z.boolean(),
  message: z.string(),
  workout: workoutSchema,
});

export type Workout = z.infer<typeof workoutSchema>;
export type WorkoutResponse = z.infer<typeof workoutResponseSchema>;
export type CreateWorkout = z.infer<typeof createWorkoutSchema>;
export type UpdateWorkout = z.infer<typeof updateWorkoutSchema>;
