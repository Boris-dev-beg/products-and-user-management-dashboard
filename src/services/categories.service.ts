import { get } from "../api/http";
import type { Categorie } from "../types/types";

export const categoriesService = {
  async getCategories() {
    // ? Get all categories
    return get<Categorie[]>("products/categories");
  },
};
