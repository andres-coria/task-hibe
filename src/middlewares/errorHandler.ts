import { NextFunction, Request, Response } from "express";
import { Prisma } from "../generated/prisma/client";
import { ZodError } from "zod";
import logger from "../utils/logger";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  logger.error({
    method: req.method,
    url: req.originalUrl,
    message: err.message || "Unhandled error",
    stack: err.stack,
    name: err.name,
    body: req.body,
    query: req.query,
  });

  if (err instanceof ZodError) {
    return res.status(400).json({
      ok: false,
      error: "Validation failed",
      details: err.flatten().fieldErrors,
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    return res.status(400).json({
      ok: false,
      error: "Database error",
      code: err.code,
      details: err.meta,
    });
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      ok: false,
      error: "Invalid Prisma query",
      message: err.message,
    });
  }

  if (err instanceof Error) {
    return res.status(500).json({
      ok: false,
      error: "Internal Server Error",
      message: err.message,
    });
  }

  return res.status(500).json({
    ok: false,
    error: "Unknown error",
  });
}
