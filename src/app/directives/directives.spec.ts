import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MovieHighlight } from './movie-highlight.directive';
import { TrendingMovie } from './trending-movie.directive';

@Component({
  imports: [MovieHighlight, TrendingMovie],
  template: `
    <div id="hl" appMovieHighlight="rgb(255, 0, 0)"></div>
    <div id="hl-default" appMovieHighlight></div>
    <div id="tr" [appTrendingMovie]="rating()"></div>
  `,
})
class HostComponent {
  rating = signal(9);
}

describe('Custom directives', () => {
  let el: HTMLElement;
  let host: HostComponent;
  let fixture: ReturnType<typeof TestBed.createComponent<HostComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    host = fixture.componentInstance;
    await fixture.whenStable();
    el = fixture.nativeElement as HTMLElement;
  });

  const q = (id: string) => el.querySelector(id) as HTMLElement;

  it('appMovieHighlight should change the colour on mouseenter and restore it on mouseleave', () => {
    const div = q('#hl');
    expect(div.style.backgroundColor).toBe('');
    div.dispatchEvent(new Event('mouseenter'));
    expect(div.style.backgroundColor).toBe('rgb(255, 0, 0)');
    div.dispatchEvent(new Event('mouseleave'));
    expect(div.style.backgroundColor).toBe('');
  });

  it('appMovieHighlight should use a default colour', () => {
    const div = q('#hl-default');
    div.dispatchEvent(new Event('mouseenter'));
    expect(div.style.backgroundColor).not.toBe('');
  });

  it('appMovieHighlight should restore an existing inline colour', () => {
    const div = q('#hl');
    div.style.backgroundColor = 'rgb(0, 0, 255)';
    div.dispatchEvent(new Event('mouseenter'));
    div.dispatchEvent(new Event('mouseleave'));
    expect(div.style.backgroundColor).toBe('rgb(0, 0, 255)');
  });

  it('appTrendingMovie should add a border for ratings of 8.5 and above', async () => {
    expect(q('#tr').style.border).toContain('3px solid');
    host.rating.set(8.5);
    await fixture.whenStable();
    expect(q('#tr').style.border).toContain('3px solid');
  });

  it('appTrendingMovie should not add a border below 8.5', async () => {
    host.rating.set(8.4);
    await fixture.whenStable();
    expect(q('#tr').style.border).toBe('');
  });
});
