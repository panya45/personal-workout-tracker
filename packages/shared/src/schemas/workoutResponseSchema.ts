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

export const workoutResponseSchema = z.object({
  ok: z.boolean(),
  message: z.string(),
  workout: workoutSchema,
});

export type Workout = z.infer<typeof workoutSchema>;
export type WorkoutResponse = z.infer<typeof workoutResponseSchema>;