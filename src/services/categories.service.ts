import { get } from "../api/http";

export const categoriesService = {
    async getCategories() {
        // ? Get all categories
        return get<{categories: string []}>("products/categories");
      },
}