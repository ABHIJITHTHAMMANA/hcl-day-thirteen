import { Pipe, PipeTransform } from '@angular/core';

/** Converts minutes to hours and minutes.  165 | movieDuration  ->  "2 hrs 45 mins" */
@Pipe({ name: 'movieDuration' })
export class MovieDurationPipe implements PipeTransform {
  transform(totalMinutes: number): string {
    const minutes = Math.max(Math.round(totalMinutes), 0);
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    const parts: string[] = [];
    if (hours > 0) parts.push(`${hours} ${hours === 1 ? 'hr' : 'hrs'}`);
    if (mins > 0 || hours === 0) parts.push(`${mins} ${mins === 1 ? 'min' : 'mins'}`);
    return parts.join(' ');
  }
}
