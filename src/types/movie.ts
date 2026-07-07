// 映画の型定義
export interface Movie {
  id: string;
  title: string;
  originalTitle?: string;
  genre: string[];
  rating: number; // 0-10
  ratingCount: number;
  description: string;
  posterImage: string;
  backdropImage?: string;
  releaseDate: string;
  runtime: number; // 分
  director: string;
  cast: Actor[];
  reviews: Review[];
  theaters: Theater[];
  schedules: Schedule[];
  tags?: string[];
}

export interface Actor {
  id: string;
  name: string;
  role: string;
  image?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
  helpful: number;
}

export interface Theater {
  id: string;
  name: string;
  location: string;
  address: string;
  phone: string;
  image?: string;
}

export interface Schedule {
  id: string;
  theaterId: string;
  date: string;
  times: string[];
  availableSeats: number;
  totalSeats: number;
  price: number;
}

export interface Ticket {
  id: string;
  movieId: string;
  theaterId: string;
  date: string;
  time: string;
  seats: string[];
  price: number;
  purchasedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  wishlist: string[]; // movie IDs
  purchasedTickets: Ticket[];
}
