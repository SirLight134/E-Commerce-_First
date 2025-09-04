export interface IProduct {
  ID: number;
  Name: string;
  Quantity: number;
  Price: number;
  Img: string;
  CategoryID: number;
  PurchaseDate?: Date;
  creditCard?: string;
}

export interface ICategory {
  ID: number;
  Name: string;
}
