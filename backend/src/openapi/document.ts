export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: 'Child Drawing AI API',
    version: '0.1.0',
  },
  paths: {
    '/api/v1/health': {
      get: {
        summary: 'Health check',
        responses: {
          '200': {
            description: 'Service is healthy',
          },
        },
      },
    },
  },
};
