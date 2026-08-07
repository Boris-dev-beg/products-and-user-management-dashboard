import { useEffect, useState } from "react";
import type { ErrorType } from "../components/Errors/types/error.type";
import { categoriesService } from "../services/categories.service";

export default function useCategories() {
  // ! states
  const [categories, setCategories] = useState<string[]>([] as string[]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>(null as unknown as ErrorType);

  // ! Functions
  useEffect(() => {
    const fetch = () => {
      async function fetchUSer() {
        try {
          setLoading(true);
          const response = await categoriesService.getCategories();

          setCategories(response);
        } catch (err) {
          setError(err as ErrorType);
        } finally {
          setLoading(false);
        }
      }
      fetchUSer();
    };
    fetch();
  }, []);
  // ! Render
  return { categories, loading, error };
}
