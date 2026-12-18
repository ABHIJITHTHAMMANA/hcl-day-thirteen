# Movie Ticket Booking Application (Day 13)

Angular application demonstrating structural directives, attribute directives, custom directives,
built-in and custom pipes, and Bootstrap CSS. All data is static.

## Components
| Component | Purpose |
|-----------|---------|
| `Header` | Bootstrap navbar |
| `Movies` | Filters (language dropdown, status buttons), alerts, card grid |
| `MovieCard` | Reusable Bootstrap card for one movie |
| `Footer` | Page footer |

## Directives
| Directive | Where |
|-----------|-------|
| `*ngFor` | Movie cards, language dropdown, status filter, show timings |
| `*ngIf` | Book Now / Sold Out / Advance Booking Not Started, No Movies Found |
| `ngSwitch` | Status message: Book Your Tickets / Releasing Soon / Tickets Unavailable |
| `ngClass` | Status badge colour (`bg-success`, `bg-warning`, `bg-danger`), seat progress colour |
| `ngStyle` | Rating colour (>=8 green, 5-<8 orange, <5 red) and price colour (by discount) |
| `appMovieHighlight` (custom) | Card background changes on mouse enter, restored on leave |
| `appTrendingMovie` (custom) | Gold border when the rating is 8.5 or above |

## Pipes
| Pipe | Use |
|------|-----|
| `uppercase` | Movie name |
| `lowercase` | Language |
| `titlecase` | Genre |
| `currency` | Ticket price in INR |
| `date` | Release date, `dd-MM-yyyy` |
| `number` | Rating, one decimal place |
| `percent` | Discount percentage |
| `slice` | First 100 characters of the description |
| `json` | Debug panel ("Show JSON" on a card) |
| `discount` (custom) | Final price after discount: 300 with 20% -> 240 |
| `movieDuration` (custom) | 165 minutes -> "2 hrs 45 mins" |

## Booking
- Clicking **Book Now** reduces the available seats by one.
- When the last seat is booked, the status becomes **Housefull**.
- Filters: language (dropdown) and status (button group).

## Folder structure
```
src/app/
├── components/   header, footer, movies, movie-card
├── directives/   movie-highlight, trending-movie
├── pipes/        discount, movie-duration
├── models/       movie.model.ts
└── services/     movie.service.ts (static data + booking logic)
public/posters/   poster images (SVG)
```

## Run
```bash
npm install
npm start        # http://localhost:4200
```
Other commands: `npm run build`, `npm test`.
