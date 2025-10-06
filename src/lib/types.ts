
export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type Product = {
  id: string;
  name: string;
  category: 'Books' | 'Templates' | 'Courses';
  price: number;
  description: string;
  longDescription: string;
  image: ImagePlaceholder;
  rating: number;
  reviews: number;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: ImagePlaceholder;
  content: string;
};

export type Order = {
  id: string;
  date: string;
  status: 'Delivered' | 'Processing' | 'Cancelled';
  total: number;
  items: {
    name: string;
    quantity: number;
  }[];
};
