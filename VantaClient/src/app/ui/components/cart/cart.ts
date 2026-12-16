import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CartService } from '../../../services/common/cart.service';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, MatIconModule, MatButtonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  cartService = inject(CartService);
  orderCompleted = false;

  increase(id: string, currentQty: number): void {
    this.cartService.updateQuantity(id, currentQty + 1);
  }

  decrease(id: string, currentQty: number): void {
    this.cartService.updateQuantity(id, currentQty - 1);
  }

  remove(id: string): void {
    this.cartService.removeItem(id);
  }

  checkout(): void {
    this.cartService.clearCart();
    this.orderCompleted = true;
  }
}