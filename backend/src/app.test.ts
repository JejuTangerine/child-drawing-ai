import request from 'supertest';
import { createApp } from './app.js';

describe('app', () => {
  it('returns the health response envelope', async () => {
    const response = await request(createApp()).get('/api/v1/health').expect(200);

    expect(response.body).toEqual({
      success: true,
      data: {
        status: 'ok',
        service: 'child-drawing-ai-backend',
      },
      message: null,
    });
  });

  it('returns the common error envelope for unknown routes', async () => {
    const response = await request(createApp()).get('/api/v1/unknown').expect(404);

    expect(response.body.success).toBe(false);
    expect(response.body.error.code).toBe('NOT_FOUND');
  });
});
