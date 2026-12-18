import type {
  Request,
  Response,
  NextFunction,
} from "express";

export function notFound(
  _req: Request,
  res: Response,
): void {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
}

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  console.error(
    "Request failed:",
    error instanceof Error ? error.name : "UnknownError",
  );

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}