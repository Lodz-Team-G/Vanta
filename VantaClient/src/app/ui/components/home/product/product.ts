import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientService } from '../../../../services/common/http-client-service';

@Component({
  selector: 'app-product',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product implements OnInit {

  private route = inject(ActivatedRoute);
  private httpClientService = inject(HttpClientService);

  product: any = null;
  productId: string = '';
  selectedImage: string = '';
  quantity: number = 1;

  loading: boolean = true;
  error: boolean = false;

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      this.productId = params.get('id') || '';

      if (this.productId) {
        this.getProduct(this.productId);
      } else {
        this.loading = false;
        this.error = true;
      }

    });
  }

  getProduct(id: string): void {

    this.loading = true;
    this.error = false;

    this.httpClientService.get<any>({
      controller: "products"
    }, id).subscribe({

      next: (product) => {

        this.product = product;

        this.selectedImage =
          product.productImages?.[0]?.url
          || '/img/placeholder.png';

        this.quantity = product.stock > 0 ? 1 : 0;

        this.loading = false;

        console.log(this.product);
      },

      error: (error) => {

        console.error(error);

        this.loading = false;
        this.error = true;

      }

    });
  }

  selectImage(url: string): void {
    this.selectedImage = url;
  }

  increaseQuantity(): void {

    if (this.quantity < this.product.stock) {
      this.quantity++;
    }

  }

  decreaseQuantity(): void {

    if (this.quantity > 1) {
      this.quantity--;
    }

  }

}