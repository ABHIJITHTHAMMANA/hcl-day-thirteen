import { Directive, ElementRef, inject, input } from '@angular/core';

/**
 * appMovieHighlight – changes the background colour while the mouse is over
 * the element and restores the original colour when the mouse leaves.
 *
 * Usage:  <div appMovieHighlight="#e7f1ff">  (colour is optional)
 */
@Directive({
  selector: '[appMovieHighlight]',
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class MovieHighlight {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly color = input<string>('', { alias: 'appMovieHighlight' });

  private originalColor = '';

  protected onMouseEnter(): void {
    this.originalColor = this.element.nativeElement.style.backgroundColor;
    this.element.nativeElement.style.backgroundColor = this.color() || '#e7f1ff';
  }

  protected onMouseLeave(): void {
    this.element.nativeElement.style.backgroundColor = this.originalColor;
  }
}
