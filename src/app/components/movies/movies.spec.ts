import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Movies } from './movies';

describe('Movies', () => {
  let fixture: ComponentFixture<Movies>;
  let el: HTMLElement;

  const cards = () => el.querySelectorAll('app-movie-card').length;
  const settle = () => fixture.whenStable();
  const clickText = async (selector: string, text: string) => {
    const button = Array.from(el.querySelectorAll<HTMLButtonElement>(selector)).find((b) => b.textContent?.trim() === text);
    if (!button) throw new Error(`Button "${text}" not found`);
    button.click();
    await settle();
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Movies] }).compileComponents();
    fixture = TestBed.createComponent(Movies);
    await settle();
    el = fixture.nativeElement as HTMLElement;
  });

  it('should display all 8 movies as cards', () => {
    expect(cards()).toBe(8);
  });

  it('should list the languages in the dropdown', async () => {
    await clickText('.dropdown-toggle', 'Language: All Languages');
    const items = Array.from(el.querySelectorAll('.dropdown-item')).map((i) => i.textContent?.trim());
    expect(items).toEqual(['All Languages', 'English', 'Hindi', 'Malayalam', 'Tamil', 'Telugu']);
    expect(el.querySelector('.dropdown-menu')?.classList).toContain('show');
  });

  it('should filter by language', async () => {
    await clickText('.dropdown-toggle', 'Language: All Languages');
    await clickText('.dropdown-item', 'Tamil');
    expect(cards()).toBe(2);
    expect(el.querySelector('.dropdown-menu')?.classList).not.toContain('show');
  });

  it('should filter by status', async () => {
    await clickText('.btn-group button', 'Now Showing');
    expect(cards()).toBe(5);
    await clickText('.btn-group button', 'Coming Soon');
    expect(cards()).toBe(2);
    await clickText('.btn-group button', 'Housefull');
    expect(cards()).toBe(1);
  });

  it('should show "No Movies Found" when nothing matches and recover with Clear filters', async () => {
    await clickText('.dropdown-toggle', 'Language: All Languages');
    await clickText('.dropdown-item', 'Telugu');
    await clickText('.btn-group button', 'Housefull');
    expect(cards()).toBe(0);
    expect(el.textContent).toContain('No Movies Found');
    await clickText('button', 'Clear filters');
    expect(cards()).toBe(8);
  });

  it('should reduce the seats by one and show a success alert when Book Now is clicked', async () => {
    const firstCard = el.querySelector('app-movie-card') as HTMLElement;
    expect(firstCard.textContent).toContain('45 / 120');
    (firstCard.querySelector('.btn-primary') as HTMLButtonElement).click();
    await settle();
    expect((el.querySelector('app-movie-card') as HTMLElement).textContent).toContain('44 / 120');
    expect(el.querySelector('.alert-success')?.textContent).toContain('44 seats left');
  });

  it('should turn a movie Housefull after the last seat is booked', async () => {
    await clickText('.btn-group button', 'Now Showing');
    // "The Last Signal" has 12 seats left; find its card
    const findCard = () =>
      Array.from(el.querySelectorAll<HTMLElement>('app-movie-card')).find((c) => c.textContent?.includes('THE LAST SIGNAL'));
    for (let i = 0; i < 12; i++) {
      (findCard()!.querySelector('.btn-primary') as HTMLButtonElement).click();
      await settle();
    }
    // It no longer appears under "Now Showing"
    expect(findCard()).toBeUndefined();
    expect(el.querySelector('.alert-warning')?.textContent).toContain('Housefull');
    await clickText('.btn-group button', 'Housefull');
    expect(cards()).toBe(2);
  });

  it('should show the selected movie as JSON', async () => {
    const link = Array.from(el.querySelectorAll<HTMLButtonElement>('.btn-link')).find((b) => b.textContent?.includes('Show JSON'));
    link!.click();
    await settle();
    expect(el.querySelector('pre')?.textContent).toContain('"name": "Thunder Strike"');
  });
});
