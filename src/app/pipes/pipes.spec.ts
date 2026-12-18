import { DiscountPipe } from './discount.pipe';
import { MovieDurationPipe } from './movie-duration.pipe';

describe('DiscountPipe', () => {
  const pipe = new DiscountPipe();

  it('should apply the discount (300 with 20% -> 240)', () => {
    expect(pipe.transform(300, 20)).toBe(240);
  });
  it('should return the price when there is no discount', () => {
    expect(pipe.transform(220, 0)).toBe(220);
    expect(pipe.transform(220)).toBe(220);
  });
  it('should keep the discount between 0 and 100', () => {
    expect(pipe.transform(100, 150)).toBe(0);
    expect(pipe.transform(100, -10)).toBe(100);
  });
});

describe('MovieDurationPipe', () => {
  const pipe = new MovieDurationPipe();

  it('should convert 165 minutes to "2 hrs 45 mins"', () => {
    expect(pipe.transform(165)).toBe('2 hrs 45 mins');
  });
  it('should handle exact hours and short movies', () => {
    expect(pipe.transform(60)).toBe('1 hr');
    expect(pipe.transform(120)).toBe('2 hrs');
    expect(pipe.transform(45)).toBe('45 mins');
    expect(pipe.transform(61)).toBe('1 hr 1 min');
    expect(pipe.transform(0)).toBe('0 mins');
  });
});
