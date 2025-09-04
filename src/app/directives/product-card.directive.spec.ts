import { ElementRef, Renderer2 } from '@angular/core';
import { ProductCardDirective } from './product-card.directive';

describe('ProductCardDirective', () => {
  let directive: ProductCardDirective;
  let mockElementRef: ElementRef;
  let mockRenderer: Renderer2;

  beforeEach(() => {
    mockElementRef = new ElementRef(document.createElement('div'));

    mockRenderer = jasmine.createSpyObj<Renderer2>('Renderer2', ['setStyle']);

    directive = new ProductCardDirective(mockElementRef, mockRenderer);
  });

  it('should create an instance', () => {
    expect(directive).toBeTruthy();
  });
});
