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
