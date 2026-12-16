import { Component, inject, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { HttpClientService } from '../../../../../services/common/http-client-service';

@Component({
  selector: 'app-create-product',
  imports: [
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatIcon,
    FormsModule
  ],
  templateUrl: './createProduct.html',
  styleUrl: './createProduct.scss',
})
export class CreateProduct implements OnInit {

  private dialogRef = inject(MatDialogRef<CreateProduct>);
  private httpClientService = inject(HttpClientService);

  name: string = '';
  stock: number = 0;
  price: number = 0;
  description: string = '';
  categoryId: string = '';

  categories: any[] = [];
  selectedImages: File[] = [];

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {

    this.httpClientService.get<any[]>({
      controller: "categories"
    }).subscribe({

      next: (categories) => {
        this.categories = categories;
      },

      error: (error) => {
        console.error(error);
      }

    });
  }

  createProduct(): void {

    const product = {
      name: this.name,
      stock: this.stock,
      price: this.price,
      description: this.description,
      categoryId: this.categoryId
    };

    this.httpClientService.post<any>({
      controller: "products"
    }, product).subscribe({

      next: () => {
        console.log("Product created successfully");
        this.dialogRef.close(true);
      },

      error: (error) => {
        console.error(error);
      }

    });

    this.dialogRef.close();

  }

  onFilesSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files) {
      this.selectedImages.push(...Array.from(input.files));
    }

    input.value = '';
  }

  removeImage(index: number): void {
    this.selectedImages.splice(index, 1);
  }

  close(): void {
    this.dialogRef.close();
  }
}