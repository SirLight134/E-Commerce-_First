export enum DiscountOffers {
  NoDiscount = 'No Discount',
  TenPercent = '10%',
  FifteenPercent = '15%',
}

export class Store {
  name: string;
  branches: string[];
  logo: string;
  discount: DiscountOffers;

  constructor(
    name: string,
    branches: string[],
    logo: string,
    discount: DiscountOffers
  ) {
    this.name = name;
    this.branches = branches;
    this.logo = logo;
    this.discount = discount;
  }
}
