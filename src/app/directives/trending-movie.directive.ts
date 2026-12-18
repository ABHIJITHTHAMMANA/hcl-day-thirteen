import { Directive, computed, input } from '@angular/core';

/**
 * appTrendingMovie – takes the movie rating as input and adds a highlighted
 * border when the rating is 8.5 or above.
 *
 * Usage:  <div [appTrendingMovie]="movie.rating">
 */
@Directive({
  selector: '[appTrendingMovie]',
  host: {
    '[style.border]': 'border()',
    '[style.box-shadow]': 'shadow()',
  },
})
export class TrendingMovie {
  static readonly TRENDING_RATING = 8.5;

  readonly rating = input<number>(0, { alias: 'appTrendingMovie' });

  private readonly isTrending = computed(() => this.rating() >= TrendingMovie.TRENDING_RATING);

  // null removes the inline style, so normal Bootstrap card styling comes back
  protected readonly border = computed(() => (this.isTrending() ? '3px solid #ffc107' : null));
  protected readonly shadow = computed(() => (this.isTrending() ? '0 0 14px rgba(255, 193, 7, 0.55)' : null));
}
