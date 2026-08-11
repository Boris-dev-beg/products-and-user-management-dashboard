import { useEffect, useState } from "react";
import { categoriesService } from "../services/categories.service";
import { useQuery } from "@tanstack/react-query";

export default function useCategories() {
  // ! states
  const [categories, setCategories] = useState<string[]>([] as string[]);
  const { data, isPending: loading, error } = useQuery({
    queryKey: ["categories"],
    queryFn: () => categoriesService.getCategories(),
  });


  // ! Functions
  useEffect(() => {
    const fetch = () => {
      if (data) setCategories(data);
    };
    fetch();
  }, [data]);
  // ! Render
  return { categories, loading, error };
}
