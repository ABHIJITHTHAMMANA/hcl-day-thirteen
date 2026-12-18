import { Pipe, PipeTransform } from '@angular/core';

/** Final ticket price after discount.  300 | discount:20  ->  240 */
@Pipe({ name: 'discount' })
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercentage: number = 0): number {
    const percent = Math.min(Math.max(discountPercentage, 0), 100);
    return price - (price * percent) / 100;
  }
}
