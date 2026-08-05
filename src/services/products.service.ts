import { del, get, post, put } from "../api/http";
import type { Product, ProductsResult } from "../types/types";

export const productsSercice = {
  async getAll() {
    // ? Get all products
    return get<ProductsResult>("products");
  },
  async getOne(id: string) {
    // ? Get a single products
    return get<{product: Product}>(`products/${id}`);
  },
  async search(search: string) {
    // ? Seach a products
    return get<ProductsResult>(`products/search?q=${search}`);
  },
  async getCategories() {
    // ? Get all categories
    return get<ProductsResult>("products/category-list");
  },
  async sortByCategory(category: string) {
    // ? Get a products by his category
    return get<ProductsResult>(`products/category/${category}`);
  },

  async post(data: Product) {
    // ? Create a product
    return post<ProductsResult>("products/add", data);
  },

  async put(id: string, data: Product) {
    // ? Create a product
    return put<ProductsResult>(`products/${id}`, data);
  },

  async delete(id: string) {
    // ? Create a product
    return del<ProductsResult>(`products/${id}`);
  },
};
