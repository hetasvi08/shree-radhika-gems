export type ProductCard = {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  salePrice?: number;
  caratWeight: number;
  origin: string;
  certificationStatus: string;
  image: string;
  badge?: string;
  stock?: number;
};

export type CategoryCard = {
  name: string;
  description: string;
  image: string;
  itemCount?: number;
};
