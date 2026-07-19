export type ApiSuccess<TData> = {
  success: true;
  data: TData;
  message: string | null;
};

export type ApiError = {
  success: false;
  error: {
    code: string;
    message: string;
    details: unknown | null;
  };
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiError;
