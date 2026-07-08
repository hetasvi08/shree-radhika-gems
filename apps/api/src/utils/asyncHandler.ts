import type { Request, Response, NextFunction, RequestHandler } from 'express';

export const asyncHandler = (handler: RequestHandler): RequestHandler => {
  return (request: Request, response: Response, next: NextFunction) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
};
