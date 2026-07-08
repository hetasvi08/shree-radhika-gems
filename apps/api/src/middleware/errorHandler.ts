import type { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/apiError.js';

export const notFound = (_request: Request, _response: Response, next: NextFunction): void => {
  next(new ApiError(404, 'Route not found'));
};

export const errorHandler = (error: ApiError, _request: Request, response: Response, _next: NextFunction): void => {
  const statusCode = error.statusCode || 500;
  response.status(statusCode).json({
    success: false,
    message: error.message || 'Internal Server Error',
    errors: error.errors ?? null
  });
};
