import { Injectable } from '@angular/core';
import { IProduct } from '../models/product.model';

@Injectable({
  providedIn: 'root', // singleton service across the app
})
export class ProductsService {
  private products: IProduct[] = [
    {
      ID: 1,
      Name: 'Laptop',
      Quantity: 10,
      Price: 15000,
      Img: 'assets/Laptop.jpeg',
      CategoryID: 1,
    },
    {
      ID: 2,
      Name: 'T-Shirt',
      Quantity: 30,
      Price: 300,
      Img: 'assets/Tshirt.jpeg',
      CategoryID: 2,
    },
    {
      ID: 3,
      Name: 'Books',
      Quantity: 5,
      Price: 2000,
      Img: 'assets/Books.jpeg',
      CategoryID: 3,
    },
    {
      ID: 4,
      Name: 'Books',
      Quantity: 5,
      Price: 2000,
      Img: 'assets/Books.jpeg',
      CategoryID: 1,
    },
    {
      ID: 5,
      Name: 'Laptop',
      Quantity: 8,
      Price: 700,
      Img: 'assets/Laptop.jpeg',
      CategoryID: 1,
    },
    {
      ID: 6,
      Name: 'Laptop',
      Quantity: 8,
      Price: 700,
      Img: 'assets/Laptop.jpeg',
      CategoryID: 1,
    },
    {
      ID: 7,
      Name: 'T-Shirt',
      Quantity: 30,
      Price: 300,
      Img: 'assets/Tshirt.jpeg',
      CategoryID: 1,
    },
    {
      ID: 8,
      Name: 'Books',
      Quantity: 5,
      Price: 2000,
      Img: 'assets/Books.jpeg',
      CategoryID: 2,
    },
    {
      ID: 9,
      Name: 'T-Shirt',
      Quantity: 30,
      Price: 300,
      Img: 'assets/Tshirt.jpeg',
      CategoryID: 3,
    },
  ];

  constructor() {}

  getAllProducts(): IProduct[] {
    return this.products;
  }

  getProductsByCatID(catID: number): IProduct[] {
    if (catID === 0) return this.products;
    return this.products.filter((p) => p.CategoryID === catID);
  }

  getProductByID(prodID: number): IProduct | undefined {
    return this.products.find((p) => p.ID === prodID);
  }
}
