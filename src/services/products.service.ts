import { del, get, post, put } from "../api/http";
import type { ProductSchemaType } from "../schemas/schemas";
import type { Product, ProductsResult } from "../types/types";

export const productsService = {
  async getAll() {
    // ? Get all products
    return get<ProductsResult>("products");
  },
  async getOne(id: number) {
    // ? Get a single products
    return get<Product>(`products/${id}`);
  },
  async search(search: string) {
    // ? Seach a products
    return get<ProductsResult>(`products/search?q=${search}`);
  },
  async getCategories() {
    // ? Get all categories
    return get<string[]>("products/category-list");
  },
  async sortByCategory(category: string) {
    // ? Get a products by his category
    return get<ProductsResult>(`products/category/${category}`);
  },

  async post(data: ProductSchemaType) {
    // ? Create a product
    return post<ProductsResult>("products/add", data);
  },

  async put(id: number, data: ProductSchemaType) {
    // ? Update a product
    return put<ProductsResult>(`products/${id}`, data);
  },

  async delete(id: number) {
    // ? Create a product
    return del<ProductsResult>(`products/${id}`);
  },
};
