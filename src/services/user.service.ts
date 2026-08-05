import { get } from "../api/http";
import type { User, UserResult } from "../types/types";

export const usersService = {
  async getAll() {
    // ? Get all users
    return get<UserResult>("users");
  },
  async getOne(id: number) {
    // ? Get a single users
    return get<User>(`users/${id}`);
  },
  async search(search: string) {
    // ? Seach a users
    return get<UserResult>(`users/search?q=${search}`);
  },
};
