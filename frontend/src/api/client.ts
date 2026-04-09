const API_URL = import.meta.env.VITE_API_URL as string;

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  unwrap?: boolean;
}

export interface ApiError {
  message: string;
  status: number;
  errors?: Record<string, string[]>;
}

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method, body, unwrap = true } = options;
  const response = await fetch(`${API_URL}${path}`, {
    method: method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const error: ApiError = {
      message: data.message ?? 'Request failed',
      status: response.status,
      errors: data.errors,
    };
    throw error;
  }

  if (response.status === 204) {
    return {} as T;
  }

  const payload = await response.json();

  if (unwrap && payload && typeof payload === 'object' && 'data' in payload) {
    return payload.data as T;
  }

  return payload as T;
}

export const apiClient = { request };
