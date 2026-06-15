import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('💥 Uncaught Application Error:', err);

  // Check if headers have already been sent to the client
  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    success: false,
    error: 'An internal server error occurred. Please try again later.',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
}
