export class AppError extends Error {
  constructor(
    public readonly code: string,
    message: string,
    public readonly statusCode = 500,
    public readonly details: unknown | null = null,
  ) {
    super(message);
    this.name = 'AppError';
  }
}
