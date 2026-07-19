export type ApiSuccess<TData> = {
  success: true;
  data: TData;
  message: string | null;
};

export type ApiErrorResponse = {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown | null;
  };
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiErrorResponse;

export function ok<TData>(data: TData, message: string | null = null): ApiSuccess<TData> {
  return {
    success: true,
    data,
    message,
  };
}

export function fail(
  code: string,
  message: string,
  details: unknown | null = null,
): ApiErrorResponse {
  return {
    success: false,
    error: {
      code,
      message,
      details,
    },
  };
}
