import { Router } from 'express';
import { ok } from '../../shared/api/apiResponse.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json(
    ok({
      status: 'ok',
      service: 'child-drawing-ai-backend',
    }),
  );
});
