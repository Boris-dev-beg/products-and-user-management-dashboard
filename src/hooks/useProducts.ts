import { useEffect, useState } from "react";
import type { Product } from "../types/types";
import { productsService } from "../services/products.service";
import type { ProductSchemaType } from "../schemas/schemas";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export default function useProducts() {
  // ! States
  const queryClient = useQueryClient();
  // ? All Product
  const [products, setProducts] = useState<Product[]>([]);
  const {
    isPending,
    error: ProdError,
    data: productsdata,
  } = useQuery({
    queryKey: ["products"],
    queryFn: productsService.getAll,
  });

  // ? One Product
  const [product, setProduct] = useState<Product>({} as Product);
  const [productId, setProductId] = useState<number | undefined>(undefined);
  const { data: oneProduct } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productsService.getOne(productId!),
    enabled: productId !== undefined,
  });

  // ? Search
  const [searchElt, setSeachElt] = useState<string>("");
  const {
    data: searchedProduct,
    isPending: searchPending,
    error: searchError,
  } = useQuery({
    queryKey: ["searchedProduct", searchElt],
    queryFn: () => productsService.search(searchElt),
    enabled: searchElt !== undefined,
  });

  // ? Sort
  const [category, setCategory] = useState<string>("");
  const { data: productsSearchedByCategory } = useQuery({
    queryKey: ["productsSearchedByCategory", category],
    queryFn: () => productsService.sortByCategory(category),
    enabled: category !== undefined,
  });

  // ? Add
  const addProductMutation = useMutation({
    mutationFn: (product: ProductSchemaType) => productsService.post(product),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  // ? Update
  const updateProductMutation = useMutation({
    mutationFn: ({ id, product }: { id: number; product: ProductSchemaType }) =>
      productsService.put(id, product),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  // ? Delete
  const deleteProductMutation = useMutation({
    mutationFn: (id: number) => productsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  // ! Functions
  // ? Fetch All Products
  useEffect(() => {
    const fetchProduct = () => {
      if (productsdata?.products) {
        setProducts(productsdata.products);
      }
      if (searchedProduct?.products) {
        const FilteredProducts = searchedProduct.products.filter((product) =>
          product.title.toLowerCase().includes(searchElt.toLowerCase()),
        );

        setProducts([...FilteredProducts]);
      }
      if (productsSearchedByCategory?.products) {
        setProducts(productsSearchedByCategory.products);
      }
    };
    fetchProduct();
  }, [productsdata, searchedProduct, searchElt, productsSearchedByCategory]);

  // ? Get One Product
  useEffect(() => {
    const fetchProduct = () => {
      if (oneProduct) {
        setProduct(oneProduct);
      }
    };
    fetchProduct();
  }, [oneProduct]);

  // ? Search a product by name
  const search = (name: string) => setSeachElt(name);

  // ? Filter products by categories
  const filter = (category: string) => setCategory(category);

  // ? Get a single Product
  const getOne = (id: number) => setProductId(id);

  // ? Add a Product
  const addProduct = (product: ProductSchemaType) =>
    addProductMutation.mutate(product);

  // ? Update a Product
  const updateProduct = (id: number, product: ProductSchemaType) =>
    updateProductMutation.mutate({ id, product });

  // ? Delete a Product
  const deleteProduct = (id: number) => deleteProductMutation.mutate(id);

  // ! Render
  return {
    product,
    products,

    ProdError,
    isPending,

    search,
    searchPending,
    searchError,

    filter,
    getOne,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}
