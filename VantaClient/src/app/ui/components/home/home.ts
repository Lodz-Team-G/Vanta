import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientService } from '../../../services/common/http-client-service';

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit
{
   products: any[] = [];

  constructor(private httpClientService: HttpClientService) {}

  ngOnInit(): void {
    this.getRandomProducts();
  }

  getRandomProducts(): void 
  {

    this.httpClientService.get<any[]>({
      controller: "products"
    }).subscribe({
      next: (products) => {

        const shuffled = [...products];

        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));

          [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
        }

        this.products = shuffled.slice(0, 3);

      },
      error: (error) => {
        console.error(error);
      }
    });
  }
}