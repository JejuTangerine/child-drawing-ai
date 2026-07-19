import type { ErrorRequestHandler } from 'express';
import { fail } from '../shared/api/apiResponse.js';
import { AppError } from '../shared/errors/AppError.js';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json(fail(error.code, error.message, error.details));
    return;
  }

  res.status(500).json(fail('INTERNAL_SERVER_ERROR', '서버 오류가 발생했습니다.'));
};
