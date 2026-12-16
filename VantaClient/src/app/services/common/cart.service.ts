import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly STORAGE_KEY = 'vanta_cart';
  private platformId = inject(PLATFORM_ID);

  private _items = signal<CartItem[]>(this.loadFromStorage());

  items = this._items.asReadonly();

  totalItems = computed(() =>
    this._items().reduce((sum, item) => sum + item.quantity, 0)
  );

  subtotal = computed(() =>
    this._items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  private loadFromStorage(): CartItem[] {
    if (!isPlatformBrowser(this.platformId)) return [];
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
  }

  addItem(product: any, quantity: number, imageUrl: string): void {
    if (!product || quantity <= 0) return;

    const current = [...this._items()];
    const index = current.findIndex(i => i.id === product.id);
    const maxStock = product.stock ?? 99;

    if (index > -1) {
      const nextQty = Math.min(current[index].quantity + quantity, maxStock);
      current[index] = { ...current[index], quantity: nextQty };
    } else {
      current.push({
        id: product.id,
        name: product.name,
        price: Number(product.price) || 0,
        imageUrl: imageUrl || '/img/placeholder.png',
        quantity: Math.min(quantity, maxStock),
        stock: maxStock
      });
    }

    this._items.set(current);
    this.saveToStorage(current);
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const updated = this._items().map(item =>
      item.id === productId
        ? { ...item, quantity: Math.min(quantity, item.stock) }
        : item
    );

    this._items.set(updated);
    this.saveToStorage(updated);
  }

  removeItem(productId: string): void {
    const updated = this._items().filter(item => item.id !== productId);
    this._items.set(updated);
    this.saveToStorage(updated);
  }

  clearCart(): void {
    this._items.set([]);
    this.saveToStorage([]);
  }
}