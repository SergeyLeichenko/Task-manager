const API_BASE_URL = import.meta.env.VITE_API_URL;

type RequestOptions = RequestInit;

export class HttpError extends Error {
  status: number;
  data?: Record<string, string>;

  constructor(status: number, message: string, data?: Record<string, string>) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers(options.headers);

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    const data = await response.json().catch(() => undefined);

    const message = data?.message || `HTTP ${response.status}`;
    throw new HttpError(response.status, message, data);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const http = {
  get: <T>(path: string) => request<T>(path),

  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  patch: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),

  put: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: <T = void>(path: string) =>
    request<T>(path, {
      method: "DELETE",
    }),
};
