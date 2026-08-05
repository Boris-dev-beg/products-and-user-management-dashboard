import { useEffect, useState } from "react";
import type { Product } from "../types/types";
import { productsSercice } from "../services/products.service";
import type { ErrorType } from "../components/Errors/types/error.type";

export default function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>();

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await productsSercice.getAll();

        setProducts(response.products);

        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    fetchProducts();
  }, []);

  return { products, loading, error };
}
