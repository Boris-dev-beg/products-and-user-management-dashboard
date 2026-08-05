import { get } from "../api/http";
import type { Product } from "../types/types";

export const productsSercice = {
  async getAll() {
    return get<{ products: Product[] }>("products");
  },
};
