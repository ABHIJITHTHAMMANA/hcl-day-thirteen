import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  it('should combine the header, movies and footer components', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-movies')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
    expect(el.querySelectorAll('app-movie-card').length).toBe(8);
  });
});
