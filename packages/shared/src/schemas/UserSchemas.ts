import { z } from "zod";

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  firstname: z.string(),
  lastname: z.string(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const createUserSchema = z.object({
  username: z.string().min(1),
  firstname: z.string().min(1),
  lastname: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
});

export const updateUserSchema = createUserSchema.partial().refine(
  (input) => Object.keys(input).length > 0,
  {
    message: "At least one user field is required.",
  },
);

export const userResponseSchema = z.object({
  ok: z.boolean(),
  message: z.string(),
  user: userSchema,
});

export type User = z.infer<typeof userSchema>;
export type UserResponse = z.infer<typeof userResponseSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;
