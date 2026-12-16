import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientService } from '../../../services/common/http-client-service';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, MatIconModule, MatButtonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  private httpClientService = inject(HttpClientService);

  totalProducts = 0;
  totalCategories = 0;
  totalStock = 0;
  loading = true;

  ngOnInit(): void {
    this.httpClientService.get<any[]>({ controller: 'products' }).subscribe({
      next: (products) => {
        this.totalProducts = products.length;
        this.totalStock = products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0);
        this.loading = false;
      },
      error: () => (this.loading = false),
    });

    this.httpClientService.get<any[]>({ controller: 'categories' }).subscribe({
      next: (categories) => (this.totalCategories = categories.length),
      error: () => {},
    });
  }
}