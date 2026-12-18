const BASE_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(
  path: string,
  options: RequestInit = {},
): Promise<Response> {
  const storedToken = localStorage.getItem("taskflow-auth");
  const token = storedToken ? JSON.parse(storedToken) : null;

  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });
}