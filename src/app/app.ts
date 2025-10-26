import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cart } from './components/cart/cart';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Cart],
  template: `
  <app-cart></app-cart>
    <router-outlet />
  `,
  styles: [],
})
export class App {
  protected readonly title = signal('shopping-cart');
}
