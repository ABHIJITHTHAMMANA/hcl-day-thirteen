import { TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  it('should show the brand and toggle the menu', async () => {
    await TestBed.configureTestingModule({ imports: [Header] }).compileComponents();
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.navbar-brand')?.textContent).toContain('Movie Booking');

    const menu = el.querySelector('.navbar-collapse') as HTMLElement;
    expect(menu.classList).not.toContain('show');
    (el.querySelector('.navbar-toggler') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(menu.classList).toContain('show');
  });
});
