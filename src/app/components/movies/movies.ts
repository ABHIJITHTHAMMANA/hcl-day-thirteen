import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie, MovieStatus } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';
import { MovieCard } from '../movie-card/movie-card';

type StatusFilter = 'All' | MovieStatus;

interface Notice {
  type: 'success' | 'warning';
  text: string;
}

@Component({
  selector: 'app-movies',
  imports: [CommonModule, MovieCard],
  templateUrl: './movies.html',
})
export class Movies {
  private readonly movieService = inject(MovieService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly languages = this.movieService.languages;
  protected readonly statusOptions: StatusFilter[] = ['All', ...this.movieService.statuses];

  // Filter state
  protected readonly selectedLanguage = signal('All');
  protected readonly selectedStatus = signal<StatusFilter>('All');
  protected readonly languageMenuOpen = signal(false);

  // Messages and debug panel
  protected readonly notice = signal<Notice | null>(null);
  private readonly selectedMovieId = signal<number | null>(null);

  protected readonly filteredMovies = computed(() => {
    const language = this.selectedLanguage();
    const status = this.selectedStatus();
    return this.movieService
      .movies()
      .filter((m) => (language === 'All' || m.language === language) && (status === 'All' || m.status === status));
  });

  // The selected movie is looked up again, so the JSON shows the latest seats and status
  protected readonly selectedMovie = computed(() => {
    const id = this.selectedMovieId();
    return id === null ? null : (this.movieService.movies().find((m) => m.id === id) ?? null);
  });

  protected trackById(_index: number, movie: Movie): number {
    return movie.id;
  }

  protected toggleLanguageMenu(): void {
    this.languageMenuOpen.update((open) => !open);
  }

  protected selectLanguage(language: string): void {
    this.selectedLanguage.set(language);
    this.languageMenuOpen.set(false);
  }

  protected selectStatus(status: StatusFilter): void {
    this.selectedStatus.set(status);
  }

  protected resetFilters(): void {
    this.selectedLanguage.set('All');
    this.selectedStatus.set('All');
  }

  protected onBook(movie: Movie): void {
    const updated = this.movieService.book(movie.id);
    if (!updated) {
      this.notice.set({ type: 'warning', text: `Sorry, tickets for ${movie.name} cannot be booked.` });
      return;
    }
    if (updated.status === 'Housefull') {
      this.notice.set({ type: 'warning', text: `Ticket booked! ${updated.name} is now Housefull.` });
    } else {
      this.notice.set({
        type: 'success',
        text: `Ticket booked for ${updated.name}. ${updated.availableSeats} seats left.`,
      });
    }
  }

  protected showDetails(movie: Movie): void {
    this.selectedMovieId.set(movie.id);
  }

  protected closeDetails(): void {
    this.selectedMovieId.set(null);
  }

  protected closeNotice(): void {
    this.notice.set(null);
  }

  // Close the language dropdown when the user clicks anywhere else
  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: Event): void {
    const dropdown = this.host.nativeElement.querySelector('.dropdown');
    if (dropdown && !dropdown.contains(event.target as Node)) {
      this.languageMenuOpen.set(false);
    }
  }
}
