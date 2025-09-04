import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IProduct } from '../models/product.model'; // adjust path if needed
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css'],
})
export class ProductCardComponent {
  @Input() product!: IProduct;
  @Input() categoryName!: string;

  @Output() buyProduct = new EventEmitter<IProduct>();
  @Output() increase = new EventEmitter<IProduct>();
  @Output() decrease = new EventEmitter<IProduct>();

  // ✅ inject Router here
  constructor(private router: Router) {}

  handleBuy() {
    this.buyProduct.emit(this.product);
  }

  handleIncrease() {
    this.increase.emit(this.product);
  }

  handleDecrease() {
    this.decrease.emit(this.product);
  }

  getQuantityStatus(product: IProduct): string {
    switch (product.Quantity) {
      case 0:
        return 'Out of Stock';
      case 1:
        return 'Last one item';
      case 2:
        return 'Last two items';
      default:
        return 'In Stock';
    }
  }

  goToDetails(productId: number): void {
    this.router.navigate(['/products', productId]).then(() => {
      console.log(`Navigation to product ${productId} completed!`);
    });
  }
}
