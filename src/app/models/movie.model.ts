export type MovieStatus = 'Now Showing' | 'Coming Soon' | 'Housefull';

export interface Movie {
  id: number;
  name: string;
  poster: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: string; // yyyy-MM-dd
  duration: number; // minutes
  ticketPrice: number; // in rupees
  discountPercentage: number; // 0 - 100
  rating: number; // 0 - 10
  availableSeats: number;
  totalSeats: number;
  status: MovieStatus;
  showTimings: string[];
}
