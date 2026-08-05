export type Product = {
  id: number;
  images: string;
  title: string;
  category: string;
  price: number;
  stock: number;
  brand: string;
};
export type ProductsResult = { products: Product[] };


export type User = {
  id: string;
  image: string;
  name: string;
  email: string;
  location: string;
  phone_number: string;
  entreprise: string;
};
