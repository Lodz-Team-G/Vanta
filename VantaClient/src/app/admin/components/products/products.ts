import { Component, inject, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CreateProduct} from './dialogs/create-Product/createProduct';
import { CreateCategory } from './dialogs/create-category/create-category';
import { MatTabsModule } from '@angular/material/tabs';
import { HttpClient } from '@angular/common/http';



@Component({
  selector: 'app-products',
  imports: [MatDialogModule, MatButtonModule, CreateProduct, MatTabsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products implements OnInit
{
  private http = inject(HttpClient);
   private dialog = inject(MatDialog)

  products: any[] = [];
  categories: any[] = [];

  ngOnInit(): void 
  {
    this.getProducts();
    this.getCategories();

  }

  getProducts(): void {
  this.http.get<any[]>(
    'https://vanta-api-8pf6.onrender.com/api/products'
  ).subscribe(data => {
    this.products = data;
  });
  }

getCategories(): void {
  this.http.get<any[]>(
    'https://vanta-api-8pf6.onrender.com/api/categories'
  ).subscribe(data => {
    this.categories = data;
  });
}

  openCreateCategoryDialog() 
  {
    this.dialog.open(CreateCategory, {
      width: '100px',
      maxWidth: '95vw'
      });
  }
    
    
  openCreateProductDialog(): void 
  {
    this.dialog.open(CreateProduct, {
      width: '300px',
      maxWidth: '95vw'
      });
  }
}
