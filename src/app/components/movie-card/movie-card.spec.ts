import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieCard } from './movie-card';
import { Movie } from '../../models/movie.model';

const base: Movie = {
  id: 1, name: 'Thunder Strike', poster: 'posters/1.svg', language: 'Telugu', genre: 'action thriller',
  description: 'x'.repeat(150), releaseDate: '2026-12-05', duration: 165, ticketPrice: 300, discountPercentage: 20,
  rating: 8.9, availableSeats: 45, totalSeats: 120, status: 'Now Showing', showTimings: ['10:00 AM', '06:00 PM'],
};

describe('MovieCard', () => {
  let fixture: ComponentFixture<MovieCard>;
  let el: HTMLElement;

  async function render(overrides: Partial<Movie> = {}) {
    fixture = TestBed.createComponent(MovieCard);
    fixture.componentRef.setInput('movie', { ...base, ...overrides });
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [MovieCard] }).compileComponents();
  });

  it('should format the data with the built-in and custom pipes', async () => {
    await render();
    const text = el.textContent ?? '';
    expect(text).toContain('THUNDER STRIKE'); // uppercase
    expect(text).toContain('telugu'); // lowercase
    expect(text).toContain('Action Thriller'); // titlecase
    expect(text).toContain('₹240'); // discount pipe + currency (INR)
    expect(text).toContain('₹300'); // original price
    expect(text).toContain('05-12-2026'); // date
    expect(text).toContain('8.9 / 10'); // number
    expect(text).toContain('20% off'); // percent
    expect(text).toContain('2 hrs 45 mins'); // movieDuration
  });

  it('should show only the first 100 characters of the description', async () => {
    await render();
    const desc = el.querySelector('.card-text')?.textContent ?? '';
    expect(desc.replace('…', '').trim().length).toBe(100);
    expect(desc).toContain('…');
  });

  it('should show Book Now and the message "Book Your Tickets" for a movie that is showing', async () => {
    await render();
    expect(el.querySelector('.btn-primary')?.textContent).toContain('Book Now');
    expect(el.querySelector('.status-message')?.textContent).toContain('Book Your Tickets');
  });

  it('should emit book when Book Now is clicked', async () => {
    await render();
    let emitted: Movie | undefined;
    fixture.componentInstance.book.subscribe((m: Movie) => (emitted = m));
    (el.querySelector('.btn-primary') as HTMLButtonElement).click();
    expect(emitted?.id).toBe(1);
  });

  it('should show Sold Out when no seats are left', async () => {
    await render({ availableSeats: 0, status: 'Housefull' });
    expect(el.textContent).toContain('Sold Out');
    expect(el.textContent).toContain('Tickets Unavailable');
    expect(el.textContent).not.toContain('Book Now');
  });

  it('should show "Advance Booking Not Started" for upcoming movies', async () => {
    await render({ status: 'Coming Soon', showTimings: [] });
    expect(el.textContent).toContain('Advance Booking Not Started');
    expect(el.textContent).toContain('Releasing Soon');
    expect(el.textContent).not.toContain('Book Now');
  });

  it('should use the right badge class for each status', async () => {
    await render();
    expect(el.querySelector('.badge.position-absolute')?.classList).toContain('bg-success');
    await render({ status: 'Coming Soon' });
    expect(el.querySelector('.badge.position-absolute')?.classList).toContain('bg-warning');
    await render({ status: 'Housefull', availableSeats: 0 });
    expect(el.querySelector('.badge.position-absolute')?.classList).toContain('bg-danger');
  });

  it('should colour the rating green, orange or red', async () => {
    const ratingEl = () => el.querySelector('.fw-semibold[style]') as HTMLElement;
    await render({ rating: 8 });
    expect(ratingEl().style.color).toBe('rgb(25, 135, 84)');
    await render({ rating: 6 });
    expect(ratingEl().style.color).toBe('rgb(253, 126, 20)');
    await render({ rating: 4.9 });
    expect(ratingEl().style.color).toBe('rgb(220, 53, 69)');
  });

  it('should list show timings and a seat progress bar', async () => {
    await render();
    expect(el.textContent).toContain('10:00 AM');
    expect(el.textContent).toContain('06:00 PM');
    const bar = el.querySelector('.progress-bar') as HTMLElement;
    expect(bar.style.width).toBe('38%');
  });

  it('should add the trending border only for ratings of 8.5 or more', async () => {
    await render({ rating: 8.5 });
    expect((el.querySelector('.card') as HTMLElement).style.border).toContain('3px solid');
    await render({ rating: 7 });
    expect((el.querySelector('.card') as HTMLElement).style.border).toBe('');
  });
});
