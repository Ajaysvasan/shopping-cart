import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Shopping Cart</h2>

    <!-- Category Choice -->
    <label>
      Category:
      <select [(ngModel)]="selectedCategory">
        <option value="">All</option>
        <option *ngFor="let cat of categories" [value]="cat">{{cat}}</option>
      </select>
    </label>

    <!-- Select Products -->
    <div *ngFor="let product of filteredProducts()">
      <label>
        <input type="checkbox" [(ngModel)]="product.selected" />
        {{product.name}} (₹{{product.price}})
      </label>
    </div>

    <button (click)="submitCart()">Add to Cart</button>

    <hr />
    <!-- Cart Output -->
    <div *ngIf="cart.length > 0">
      <h3>Items in Cart</h3>
      <ul>
        <li *ngFor="let item of cart">{{item.name}} - ₹{{item.price}}</li>
      </ul>
      <strong>Total: ₹{{getTotal()}}</strong>
    </div>
  `,
  styles: ``,
})
export class Cart {
  products = [
    { name: 's24', price: 720000, category: 'electronic', selected: false },
    { name: '2 Litter bottle', price: 500, category: 'non electronic', selected: false }
  ];

  selectedCategory: string = '';
  cart: any[] = [];

  get categories() {
    return [...new Set(this.products.map(p => p.category))];
  }

  filteredProducts() {
    if (!this.selectedCategory) return this.products;
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  submitCart() {
    this.cart = this.products.filter(p => p.selected);
  }

  getTotal() {
    return this.cart.reduce((sum, item) => sum + item.price, 0);
  }
}
