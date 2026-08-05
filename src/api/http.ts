import { apiProducts } from "./client";

export async function get<T>(URL: string, data?: Record<string, any>) {
  const response = apiProducts.get(URL, data);

  return response.json<T>();
}
