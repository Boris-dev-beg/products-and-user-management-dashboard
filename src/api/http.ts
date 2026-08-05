import { apiProducts } from "./client";

export async function get<T>(URL: string) {
  const response = apiProducts.get(URL);

  return response.json<T>();
}

export async function post<T>(url: string, data: any) {
  const response = apiProducts.post(url, data);
  return response.json<T>();
}

export async function put<T>(url: string, data: any) {
  const response = apiProducts.put(url, data);
  return response.json<T>();
}

export async function del<T>(url: string) {
  const response = apiProducts.delete(url);
  return response.json<T>();
}
