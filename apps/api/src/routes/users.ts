import { prisma } from "@fittrack/db";
import { createUserSchema } from "@fittrack/shared";
import { Router } from "express";
import { ZodError } from "zod";
import { updateUserSchema } from "../../../../packages/shared/dist/schemas/UserSchemas.js";

export const userRouter = Router();

userRouter.get("/", async (_request, response, next) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    response.json({
      ok: true,
      users,
    });
  } catch (error) {
    next(error);
  }
});

userRouter.get("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;

    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user) {
      response.status(404).json({
        ok: false,
        error: "User not found",
      });
      return;
    }

    response.json({
      ok: true,
      user,
    });
  } catch (error) {
    next(error);
  }
});

userRouter.post("/", async (request, response, next) => {
  try {
    const input = createUserSchema.parse(request.body);

    const user = await prisma.user.create({
      data: {
        username: input.username,
        firstname: input.firstname,
        lastname: input.lastname,
        email: input.email,
        phone: input.phone,
      },
    });

    response.status(201).json({
      ok: true,
      message: "User created successfully.",
      user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        ok: false,
        error: "Invalid user data provided.",
        issues: error.issues,
      });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2002") {
      response.status(409).json({
        ok: false,
        error: "Username already exists.",
      });
      return;
    }

    next(error);
  }
});

userRouter.patch("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;
    const input = updateUserSchema.parse(request.body);

    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        ...input,
        updatedAt: new Date(),
      },
    });

    response.json({
      ok: true,
      message: "User updated successfully.",
      user,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      response.status(400).json({
        ok: false,
        error: "Invalid user data provided.",
        issues: error.issues,
      });
    } else {
      next(error);
    }
  }
});

userRouter.delete("/:id", async (request, response, next) => {
  try {
    const { id } = request.params;
    await prisma.user.delete({
      where: {
        id,
      },
    });

    response.json({
      ok: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      response.status(404).json({
        ok: false,
        error: "User not found.",
      });
    } else {
      next(error);
    }
  }
});
