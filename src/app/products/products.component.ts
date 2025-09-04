import { Component, OnInit } from '@angular/core';
import { IProduct, ICategory } from '../models/product.model';
import { ProductsService } from '../services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit {
  categories: ICategory[] = [
    { ID: 0, Name: 'All Categories' },
    { ID: 1, Name: 'Electronics' },
    { ID: 2, Name: 'Clothing' },
    { ID: 3, Name: 'Books' },
  ];

  maxPrice: number = 0;
  selectedCategory: number = 0;
  products: IProduct[] = [];

  constructor(
    private productsService: ProductsService,
    private router: Router // ✅ Inject Router
  ) {}

  ngOnInit(): void {
    this.products = this.productsService.getAllProducts();
  }

  get filteredProducts(): IProduct[] {
    let filtered = this.productsService.getAllProducts();

    if (this.selectedCategory !== 0) {
      filtered = this.productsService.getProductsByCatID(this.selectedCategory);
    }

    if (this.maxPrice && this.maxPrice > 0) {
      filtered = filtered.filter((p) => p.Price <= this.maxPrice);
    }

    return filtered;
  }

  getCategoryName(categoryID: number): string {
    const category = this.categories.find((c) => c.ID === categoryID);
    return category ? category.Name : 'Unknown';
  }

  buy(product: IProduct): void {
    if (product.Quantity > 0) {
      product.Quantity -= 1;
      product.PurchaseDate = new Date();
      product.creditCard = '1234567891011123';
    }
  }

  increaseQuantity(product: IProduct): void {
    product.Quantity += 1;
  }

  decreaseQuantity(product: IProduct): void {
    if (product.Quantity > 0) {
      product.Quantity -= 1;
    }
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
}
