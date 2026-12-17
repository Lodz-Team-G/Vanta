import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CartService } from '../services/common/cart.service';
import { AuthService } from '../services/common/auth.service';
import { AuthDialog } from '../ui/components/auth-dialog/auth-dialog';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private router = inject(Router);
  private dialog = inject(MatDialog);
  cartService = inject(CartService);
  authService = inject(AuthService);

  searchTerm: string = '';

  get currentUser() {
    return this.authService.user();
  }

  onSearch(): void {
    const q = this.searchTerm.trim();
    this.router.navigate(['/products'], {
      queryParams: q ? { search: q } : {}
    });
  }

  openAuthDialog(): void {
    this.dialog.open(AuthDialog, {
      width: '450px',
      maxWidth: '95vw'
    });
  }

  logout(): void {
    this.authService.logout();
  }
}