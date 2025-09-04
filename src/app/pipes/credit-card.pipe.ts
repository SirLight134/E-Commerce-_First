import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'creditCard',
})
export class CreditCardPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';

    const digits = value.replace(/\D/g, '');

    const formatted = digits.match(/.{1,4}/g)?.join(' - ');

    return formatted ?? value;
  }
}
