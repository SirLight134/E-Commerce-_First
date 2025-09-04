import {
  Directive,
  ElementRef,
  HostListener,
  Input,
  OnChanges,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[appProductCard]',
})
export class ProductCardDirective implements OnChanges {
  @Input() borderColor: string = '#ccc';
  @Input() shadow: string = '0 5  px 6px rgba(0,0,0,0.2)';

  constructor(private el: ElementRef, private renderer: Renderer2) {
    this.setStyle(this.borderColor, this.shadow);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['borderColor'] || changes['shadow']) {
      this.setStyle(this.borderColor, this.shadow);
    }
  }

  private setStyle(borderColor: string, shadow: string) {
    this.renderer.setStyle(this.el.nativeElement, 'border-radius', '12px');
    this.renderer.setStyle(
      this.el.nativeElement,
      'border',
      `2px solid ${borderColor}`
    );
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', shadow);
    this.renderer.setStyle(
      this.el.nativeElement,
      'transition',
      'all 0.3s ease'
    );
  }

  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'box-shadow',
      '0 6px 15px rgba(0,0,0,0.35)'
    );
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.el.nativeElement, 'box-shadow', this.shadow);
  }
}
