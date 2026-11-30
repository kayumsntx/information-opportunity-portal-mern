import type { ErrorRequestHandler, RequestHandler } from "express";
import { env } from "../config/env";
import { ApiError } from "../common/ApiError";

export const notFound: RequestHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  const message =
    err instanceof ApiError ? err.message : "Internal server error";

  const body: Record<string, unknown> = {
    success: false,
    error: { message, statusCode },
  };

  if (err instanceof ApiError && err.details) {
    body.error = { ...(body.error as object), details: err.details };
  }

  if (env.NODE_ENV !== "production" && err instanceof Error && err.stack) {
    (body.error as Record<string, unknown>).stack = err.stack;
  }

  res.status(statusCode).json(body);
};