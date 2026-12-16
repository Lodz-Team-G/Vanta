import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/common/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private router = inject(Router);
  cartService = inject(CartService);
  searchTerm: string = '';

  onSearch(): void {
    const q = this.searchTerm.trim();
    this.router.navigate(['/products'], {
      queryParams: q ? { search: q } : {}
    });
  }
}