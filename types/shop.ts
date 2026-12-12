export type Product = {
  id: number;
  name: string;
  desc: string;
  price: number;
  img: string;
};

export type Shop = {
  name: string;
  tagline: string;
  phone: string;
  address: string;
  hours: string;
  products: Product[];
};