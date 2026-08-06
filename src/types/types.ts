export type Product = {
  id: number;
  images: string;
  title: string;
  category: string;
  price: number;
  stock: number;
  brand: string;
  warrantyInformation: string;
  description: string;
};
export type ProductsResult = { products: Product[] };

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  image: string;
  email: string;
  address: {
    country: string;
  };
  phone: string;
  company: {
    name: string;
  };
};

export type UserResult = { users: User[] };

export type Categorie = {
  slug: string;
  name: string;
  url: string;
};
