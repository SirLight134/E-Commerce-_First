import { Component } from '@angular/core';
import { DiscountOffers, Store } from './models/store.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  store: Store = {
    name: 'NTI Store',
    logo: 'assets/banner.jpeg',
    branches: ['Cairo', 'Alex'],
    discount: DiscountOffers.FifteenPercent,
  };

  clientName: string = 'Ibrahim';
  isPurchased: boolean = false;
  title: any;

  buy() {
    this.isPurchased = true;
  }
}
