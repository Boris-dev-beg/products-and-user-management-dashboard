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

export const Users = [
 {
      id: 1,
      firstName: "Emily",
      lastName: "Johnson",
      maidenName: "Smith",
      age: 29,
      gender: "female",
      email: "emily.johnson@x.dummyjson.com",
      phone: "+81 965-431-3024",
      username: "emilys",
      password: "emilyspass",
      birthDate: "1996-5-30",
      image: "https://dummyjson.com/icon/emilys/128",
      bloodGroup: "O-",
      height: 193.24,
      weight: 63.16,
      eyeColor: "Green",
      address: {
        
        country: "United States"
      },
      company: {
        name: "Dooley, Kozey and Cronin",
      },
    },
];
