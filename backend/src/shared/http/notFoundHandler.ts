import type { Request, Response } from 'express';
import { fail } from '../api/apiResponse.js';

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json(fail('NOT_FOUND', '요청한 API를 찾을 수 없습니다.', { path: req.path }));
}
