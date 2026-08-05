import ky from "ky";

export const apiProducts = ky.create({
  prefix: "https://dummyjson.com/",
});

