import {
  Boxes,
  BoxesIcon,
  PlusCircle,
  ScanBox,
  SquaresExclude,
  Users2,
} from "lucide-react";

export const ProductLinks = [
  {
    icon: Boxes,
    href: "/",
    text: "All products",
  },
  {
    icon: PlusCircle,
    href: "/",
    text: "Add product",
  },
  {
    icon: SquaresExclude,
    href: "/",
    text: "Categories",
  },
];

export const UserLinks = [
  {
    icon: Users2,
    href: "/",
    text: "All Users",
  },
];

export const KPIsDatas = [
  {
    icon: ScanBox,
    title: "Products",
    value: 194,
    subtitle: "All Products",
    iconColor: "blue",
  },
  {
    icon: Users2,
    title: "Users",
    value: 30,
    subtitle: "Total Users",
    iconColor: "green",
  },
  {
    icon: BoxesIcon,
    title: "Categories",
    value: 10,
    subtitle: "Available Categrories",
    iconColor: "purple",
  },
];

export const Products = [
  {
    id: "0",
    image: "/",
    name: "iphone 9",
    category: "smartphone",
    prix: 549,
    quantity: 94,
    brand: "Apple",
  },
  {
    id: "1",
    image: "/",
    name: "Sanmsung Universe 9",
    category: "laptop",
    prix: 1249,
    quantity: 50,
    brand: "Samsung",
  },
  {
    id: "3",
    image: "/",
    name: "Apple watch Serie 4",
    category: "smartwatches",
    prix: 399,
    quantity: 100,
    brand: "Apple",
  },
  {
    id: "4",
    image: "/",
    name: "CanonEOS 80D",
    category: "cameras",
    prix: 929,
    quantity: 7,
    brand: "Canon",
  },
  {
    id: "5",
    image: "/",
    name: "Sonny WH-1000XM3",
    category: "headphones",
    prix: 299,
    quantity: 95,
    brand: "Sonny",
  },
];
