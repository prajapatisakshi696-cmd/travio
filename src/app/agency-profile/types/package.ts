export interface TravelPackage {
  id: string;
  title: string;
  destination: string;
  category: string;
  price: number;
  duration: string;
  rating: number;
  thumbnail: string;
  images: string[];
  overview: string;
  includes: string[];
  excludes: string[];
}
