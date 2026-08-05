import ky from "ky";

export const api = ky.create({
  prefix: "https://dummyjson.com/",
});

