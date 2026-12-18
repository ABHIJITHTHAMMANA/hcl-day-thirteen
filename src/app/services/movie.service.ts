import { Injectable, computed, signal } from '@angular/core';
import { Movie, MovieStatus } from '../models/movie.model';

const TIMINGS = ['10:00 AM', '01:30 PM', '06:00 PM', '09:30 PM'];

/** Static movie data and the booking logic (no backend needed). */
@Injectable({ providedIn: 'root' })
export class MovieService {
  readonly statuses: MovieStatus[] = ['Now Showing', 'Coming Soon', 'Housefull'];

  private readonly state = signal<Movie[]>([
    {
      id: 1, name: 'Thunder Strike', poster: 'posters/1.svg', language: 'Telugu', genre: 'action thriller',
      description: 'A fearless police officer races against time to stop a city-wide blackout engineered by a ruthless gang. Every minute counts as the line between hero and outlaw begins to blur.',
      releaseDate: '2026-12-05', duration: 165, ticketPrice: 250, discountPercentage: 10, rating: 8.9,
      availableSeats: 45, totalSeats: 120, status: 'Now Showing', showTimings: TIMINGS,
    },
    {
      id: 2, name: 'Moonlight Diaries', poster: 'posters/2.svg', language: 'Hindi', genre: 'romantic drama',
      description: 'Two strangers exchange letters through a lost-and-found box at a small railway station and slowly fall in love without ever meeting. A gentle story about patience, fate and second chances.',
      releaseDate: '2026-11-28', duration: 138, ticketPrice: 300, discountPercentage: 20, rating: 8.2,
      availableSeats: 60, totalSeats: 100, status: 'Now Showing', showTimings: TIMINGS.slice(1),
    },
    {
      id: 3, name: 'The Last Signal', poster: 'posters/3.svg', language: 'English', genre: 'science fiction',
      description: 'When a deep-space station receives a message from Earth that has not been sent yet, its crew must decide whether to trust the future or change it. A tense, thoughtful sci-fi mystery.',
      releaseDate: '2026-12-01', duration: 152, ticketPrice: 350, discountPercentage: 15, rating: 7.6,
      availableSeats: 12, totalSeats: 80, status: 'Now Showing', showTimings: [TIMINGS[0], TIMINGS[2], TIMINGS[3]],
    },
    {
      id: 4, name: 'Kitchen Wars', poster: 'posters/4.svg', language: 'Tamil', genre: 'family comedy',
      description: 'Three rival chefs share one tiny restaurant kitchen and one very important food critic. Chaos, burnt biryani and unexpected friendship follow in this light-hearted comedy.',
      releaseDate: '2026-12-10', duration: 128, ticketPrice: 220, discountPercentage: 0, rating: 4.6,
      availableSeats: 90, totalSeats: 150, status: 'Now Showing', showTimings: TIMINGS.slice(0, 3),
    },
    {
      id: 5, name: 'Shadow of the Hills', poster: 'posters/5.svg', language: 'Malayalam', genre: 'mystery thriller',
      description: 'A retired detective returns to his hill-station hometown for a funeral and finds that every villager is hiding the same secret. Slow-burning, atmospheric and full of surprises.',
      releaseDate: '2026-11-20', duration: 142, ticketPrice: 280, discountPercentage: 10, rating: 8.7,
      availableSeats: 0, totalSeats: 90, status: 'Housefull', showTimings: TIMINGS,
    },
    {
      id: 6, name: 'Galaxy Guardians 2', poster: 'posters/6.svg', language: 'English', genre: 'space adventure',
      description: 'The misfit crew of the starship Aurora is back, this time defending a peaceful planet from a fleet that cannot be seen on any radar. Bigger battles, bigger laughs, bigger hearts.',
      releaseDate: '2027-01-15', duration: 160, ticketPrice: 400, discountPercentage: 25, rating: 8.0,
      availableSeats: 150, totalSeats: 150, status: 'Coming Soon', showTimings: [],
    },
    {
      id: 7, name: 'Monsoon Melody', poster: 'posters/7.svg', language: 'Hindi', genre: 'musical drama',
      description: 'A street singer and a classical dancer team up to save an old theatre from being demolished before the first rains arrive. Twelve original songs and a lot of heart.',
      releaseDate: '2027-01-08', duration: 134, ticketPrice: 260, discountPercentage: 5, rating: 6.8,
      availableSeats: 100, totalSeats: 100, status: 'Coming Soon', showTimings: [],
    },
    {
      id: 8, name: 'Royal Heist', poster: 'posters/8.svg', language: 'Tamil', genre: 'crime thriller',
      description: 'A retired thief assembles one last crew to steal a legendary diamond from a palace-turned-museum during a royal wedding. Stylish, fast and full of double-crosses.',
      releaseDate: '2026-12-12', duration: 156, ticketPrice: 320, discountPercentage: 30, rating: 8.5,
      availableSeats: 25, totalSeats: 110, status: 'Now Showing', showTimings: TIMINGS,
    },
  ]);

  readonly movies = this.state.asReadonly();
  readonly languages = computed(() => [...new Set(this.state().map((m) => m.language))].sort());

  /**
   * Books one seat. Returns the updated movie, or undefined when booking is not possible.
   * The status becomes "Housefull" when the last seat is booked.
   */
  book(movieId: number): Movie | undefined {
    const movie = this.state().find((m) => m.id === movieId);
    if (!movie || movie.status !== 'Now Showing' || movie.availableSeats <= 0) {
      return undefined;
    }

    const availableSeats = movie.availableSeats - 1;
    const updated: Movie = {
      ...movie,
      availableSeats,
      status: availableSeats === 0 ? 'Housefull' : movie.status,
    };
    this.state.update((list) => list.map((m) => (m.id === movieId ? updated : m)));
    return updated;
  }
}
