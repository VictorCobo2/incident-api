import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../helpers/app-error';

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: 'Validation error',
      errors: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    });
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
      details: error.details ?? null,
    });
  }

  console.error(error);

  return res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
}