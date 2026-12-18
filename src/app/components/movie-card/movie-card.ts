import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie, MovieStatus } from '../../models/movie.model';
import { MovieHighlight } from '../../directives/movie-highlight.directive';
import { TrendingMovie } from '../../directives/trending-movie.directive';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration.pipe';

/** Reusable Bootstrap card for one movie. */
@Component({
  selector: 'app-movie-card',
  imports: [CommonModule, MovieHighlight, TrendingMovie, DiscountPipe, MovieDurationPipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {
  readonly movie = input.required<Movie>();

  readonly book = output<Movie>();
  readonly details = output<Movie>();

  // ngClass: Bootstrap badge colours for each status
  protected readonly statusClasses: Record<MovieStatus, string[]> = {
    'Now Showing': ['bg-success'],
    'Coming Soon': ['bg-warning', 'text-dark'],
    'Housefull': ['bg-danger'],
  };

  // Book Now is available only for movies that are showing and have seats
  protected readonly canBook = computed(
    () => this.movie().status === 'Now Showing' && this.movie().availableSeats > 0
  );

  // ngStyle: rating colour  (>= 8 green, 5 to <8 orange, < 5 red)
  protected readonly ratingColor = computed(() => {
    const rating = this.movie().rating;
    if (rating >= 8) return '#198754';
    if (rating >= 5) return '#fd7e14';
    return '#dc3545';
  });

  // ngStyle: price colour depends on the discount
  protected readonly priceColor = computed(() => {
    const discount = this.movie().discountPercentage;
    if (discount >= 20) return '#198754'; // big discount -> green
    if (discount > 0) return '#0d6efd'; // small discount -> blue
    return '#212529'; // no discount -> normal
  });

  protected readonly seatPercent = computed(() => {
    const { availableSeats, totalSeats } = this.movie();
    return totalSeats > 0 ? Math.round((availableSeats / totalSeats) * 100) : 0;
  });

  protected readonly seatBarClass = computed(() => {
    const percent = this.seatPercent();
    if (percent > 50) return 'bg-success';
    if (percent > 20) return 'bg-warning';
    return 'bg-danger';
  });
}
