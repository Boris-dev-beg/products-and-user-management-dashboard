import { useEffect, useState } from "react";
import type { Product } from "../types/types";
import { productsService } from "../services/products.service";
import type { ErrorType } from "../components/Errors/types/error.type";
import type { ProductSchemaType } from "../schemas/schemas";

export default function useProducts() {
  // ! States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [product, setProduct] = useState<Product>({} as Product);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType | null>(null);

  // ! Functions
  // ? Fetch All Products
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await productsService.getAll();
        const categoriesResponse = await productsService.getCategories();

        setProducts(response.products);
        setCategories(categoriesResponse);

        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  // ? Search a product by name
  const search = (searchTerm: string) => {
    async function searchProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await productsService.search(searchTerm);

        const strictlyFilteredProducts = response.products.filter((product) =>
          product.title.toLowerCase().includes(searchTerm.toLowerCase()),
        );

        setProducts([...strictlyFilteredProducts]);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    searchProducts();
  };

  // ? Filter products by categories
  const filter = (category: string) => {
    async function searchProducts() {
      try {
        setLoading(true);
        const response = await productsService.sortByCategory(category);

        setProducts(response.products);

        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    searchProducts();
  };

  // ? Get a single Product
  const getOne = (id: number) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);
        const response = await productsService.getOne(id);

        setProduct(response);
        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  };

  // ? Add a Product
  const addProduct = (product: Product) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsService.post(product);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  };

  // ? Update a Product
  const updateProduct = (id: number, product: ProductSchemaType) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsService.put(id, product);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  };

  // ? Delete a Product
  const deleteProduct = (id: number) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsService.delete(id);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setError(err as ErrorType);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  };
  
  // ! Render
  return {
    product,
    products,
    categories,
    loading,
    error,
    search,
    filter,
    getOne,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
