import { useEffect, useState } from "react";
import type { Product } from "../types/types";
import { productsSercice } from "../services/products.service";
import type { ErrorType } from "../components/Errors/types/error.type";

export default function useProducts() {
  // ! States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Product[]>([]);
  const [product, setProduct] = useState<Product>();

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<ErrorType>();

  // ! Functions
  // ? Fetch All Products
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const response = await productsSercice.getAll();
        const categoriesResponse = await productsSercice.getCategories();

        setProducts(response.products);
        setCategories(categoriesResponse.products);

        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    fetchProducts();
  }, []);

  // ? Search a product by name
  const search = (name: string) => {
    async function searchProducts() {
      try {
        setLoading(true);
        const response = await productsSercice.search(name);

        setProducts(response.products);

        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    searchProducts();
  };

  // ? Filter products by categories
  const filter = (category: string) => {
    async function searchProducts() {
      try {
        setLoading(true);
        const response = await productsSercice.sortByCategory(category);

        setProducts(response.products);

        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    searchProducts();
  };

  // ? Get a single Product
  const getOne = (id: string) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsSercice.getOne(id);

        setProduct(response.product);
        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    fetchProduct();
  };

  // ? Add a Product
  const addProduct = (product: Product) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsSercice.post(product);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    fetchProduct();
  };

  // ? Update a Product
  const updateProduct = (id: string, product: Product) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsSercice.put(id, product);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
      }
    }
    fetchProduct();
  };

  // ? Delete a Product
  const deleteProduct = (id: string) => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const response = await productsSercice.delete(id);

        console.log(response.products);
        setLoading(false);
      } catch (err) {
        setTimeout(() => {
          setError(err as ErrorType);
        }, 10000);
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
