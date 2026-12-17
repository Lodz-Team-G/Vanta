import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CartService } from '../../../services/common/cart.service';
import { AuthService } from '../../../services/common/auth.service';
import { AuthDialog } from '../auth-dialog/auth-dialog';
import { calcDiscountedPrice, getProductMeta } from '../../../services/common/product-meta';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, MatIconModule, MatButtonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart {
  cartService = inject(CartService);
  authService = inject(AuthService);
  private dialog = inject(MatDialog);
  orderCompleted = false;

  getDiscount(name: string): number {
    return getProductMeta(name)?.discount ?? 0;
  }

  getUnitPrice(name: string, basePrice: number): number {
    const discount = this.getDiscount(name);
    if (this.authService.isLoggedIn() && discount > 0) {
      return calcDiscountedPrice(basePrice, discount);
    }
    return basePrice;
  }

  get subscriberSavings(): number {
    if (!this.authService.isLoggedIn()) return 0;
    const saved = this.cartService.items().reduce((sum, item) => {
      const unit = this.getUnitPrice(item.name, item.price);
      return sum + (item.price - unit) * item.quantity;
    }, 0);
    return Math.round(saved * 100) / 100;
  }

  get potentialSavings(): number {
    const saved = this.cartService.items().reduce((sum, item) => {
      const discount = this.getDiscount(item.name);
      const unit = discount > 0 ? calcDiscountedPrice(item.price, discount) : item.price;
      return sum + (item.price - unit) * item.quantity;
    }, 0);
    return Math.round(saved * 100) / 100;
  }

  get finalTotal(): number {
    return Math.max(0, Math.round((this.cartService.subtotal() - this.subscriberSavings) * 100) / 100);
  }

  openAuthDialog(): void {
    this.dialog.open(AuthDialog, { width: '450px', maxWidth: '95vw' });
  }

  increase(id: string, qty: number): void {
    this.cartService.updateQuantity(id, qty + 1);
  }

  decrease(id: string, qty: number): void {
    this.cartService.updateQuantity(id, qty - 1);
  }

  remove(id: string): void {
    this.cartService.removeItem(id);
  }

  checkout(): void {
    this.cartService.clearCart();
    this.orderCompleted = true;
  }
}