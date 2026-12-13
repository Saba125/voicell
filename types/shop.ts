export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageAlt:string
};

export type Shop = {
  name: string;
  tagline: string;
  phone: string;
  address: string;
  hours: string;
  products: Product[];
};