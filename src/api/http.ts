import { api } from "./client";

export async function get<T>(URL: string) {
  const response = api.get(URL);

  return response.json<T>();
}

export async function post<T>(url: string, data: any) {
  const response = api.post(url, data);
  return response.json<T>();
}

export async function put<T>(url: string, data: any) {
  const response = api.put(url, data);
  return response.json<T>();
}

export async function del<T>(url: string) {
  const response = api.delete(url);
  return response.json<T>();
}
