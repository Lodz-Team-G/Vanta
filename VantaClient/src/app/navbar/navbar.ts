import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CartService } from '../services/common/cart.service';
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
export class Navbar implements OnInit {
  private router = inject(Router);
  private dialog = inject(MatDialog);
  cartService = inject(CartService);

  searchTerm: string = '';
  currentUser: any = null;

  ngOnInit(): void {
    this.loadUser();
  }

  onSearch(): void {
    const q = this.searchTerm.trim();
    this.router.navigate(['/products'], {
      queryParams: q ? { search: q } : {}
    });
  }

  loadUser(): void {
    if (typeof window === 'undefined') return;
    const user = localStorage.getItem('user');
    this.currentUser = user ? JSON.parse(user) : null;
  }

  openAuthDialog(): void {
    const dialogRef = this.dialog.open(AuthDialog, {
      width: '450px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe(() => {
      this.loadUser();
    });
  }

  logout(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user');
    }
    this.currentUser = null;
  }
}