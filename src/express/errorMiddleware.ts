import { Request, Response, NextFunction } from "express";
import { ApiError } from "../core/ApiError.js";

interface ErrorResponse {
  success: false;
  message: string;
  errors?: any;
  stack?: string;
}

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const isApiError = err instanceof ApiError;

  const statusCode = isApiError ? err.statusCode : 500;

  const message =
    isApiError && err.isOperational ? err.message : "Internal Server Error";

  const response: ErrorResponse = {
    success: false,
    message,
  };

  if (isApiError && err.errors) {
    response.errors = err.errors;
  }

  return res.status(statusCode).json(response);
};
