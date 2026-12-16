import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientService } from '../../../services/common/http-client-service';

@Component({
  selector: 'app-products',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products implements OnInit {
  private httpClientService = inject(HttpClientService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  allProducts: any[] = [];
  filteredProducts: any[] = [];
  categories: any[] = [];

  selectedCategory: string = '';
  searchQuery: string = '';
  loading: boolean = true;

  ngOnInit(): void {
    this.loadData();

    this.route.queryParamMap.subscribe(params => {
      this.selectedCategory = params.get('category') || '';
      this.searchQuery = params.get('search') || params.get('q') || '';
      this.applyFilters();
    });
  }

  loadData(): void {
    this.loading = true;

    this.httpClientService.get<any[]>({
      controller: 'categories'
    }).subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (err) => console.error(err)
    });

    this.httpClientService.get<any[]>({
      controller: 'products'
    }).subscribe({
      next: (products) => {
        this.allProducts = products;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  selectCategory(categoryId: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: categoryId || null },
      queryParamsHandling: 'merge'
    });
  }

  clearFilters(): void {
    this.router.navigate(['/products']);
  }

  applyFilters(): void {
    let result = [...this.allProducts];

    if (this.selectedCategory) {
      const target = this.selectedCategory.toLowerCase();
      result = result.filter(p =>
        (p.categoryId || '').toLowerCase() === target ||
        (p.name || '').toLowerCase().includes(target.replace(/-/g, ' '))
      );
    }

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.trim().toLowerCase();
      result = result.filter(p =>
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
      );
    }

    this.filteredProducts = result;
  }

  getMainImage(product: any): string {
    const main = product.productImages?.find((img: any) => img.isMain) || product.productImages?.[0];
    return main?.imageUrl || main?.url || '/img/placeholder.png';
  }
}