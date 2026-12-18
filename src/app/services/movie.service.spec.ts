import { TestBed } from '@angular/core/testing';
import { MovieService } from './movie.service';

describe('MovieService', () => {
  let service: MovieService;
  const find = (id: number) => service.movies().find((m) => m.id === id)!;

  beforeEach(() => {
    service = TestBed.inject(MovieService);
  });

  it('should have at least 8 movies with all three statuses', () => {
    expect(service.movies().length).toBeGreaterThanOrEqual(8);
    const statuses = new Set(service.movies().map((m) => m.status));
    expect(statuses).toEqual(new Set(['Now Showing', 'Coming Soon', 'Housefull']));
  });

  it('should list the distinct languages', () => {
    expect(service.languages()).toEqual(['English', 'Hindi', 'Malayalam', 'Tamil', 'Telugu']);
  });

  it('should decrease the available seats by one when booking', () => {
    const before = find(1).availableSeats;
    const result = service.book(1);
    expect(result?.availableSeats).toBe(before - 1);
    expect(find(1).availableSeats).toBe(before - 1);
  });

  it('should set the status to Housefull when the last seat is booked', () => {
    const seats = find(3).availableSeats;
    for (let i = 0; i < seats; i++) service.book(3);
    expect(find(3).availableSeats).toBe(0);
    expect(find(3).status).toBe('Housefull');
    expect(service.book(3)).toBeUndefined();
  });

  it('should not book Coming Soon or Housefull movies', () => {
    expect(service.book(6)).toBeUndefined();
    expect(service.book(5)).toBeUndefined();
    expect(find(6).availableSeats).toBe(find(6).totalSeats);
  });
});
