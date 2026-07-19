import type { ApiResponse } from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000/api/v1';

export async function apiGet<TData>(path: string): Promise<ApiResponse<TData>> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  return response.json() as Promise<ApiResponse<TData>>;
}
