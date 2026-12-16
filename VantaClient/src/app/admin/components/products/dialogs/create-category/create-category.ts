import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { HttpClientService } from '../../../../../services/common/http-client-service';

@Component({
  selector: 'app-create-category',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatButtonModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './create-category.html',
  styleUrl: './create-category.scss',
})
export class CreateCategory {

  private dialogRef = inject(MatDialogRef<CreateCategory>);
  private httpClientService = inject(HttpClientService);

  name: string = "";
  description: string = "";

  create(): void {

    this.httpClientService.post<{ name: string; description: string }>({
      controller: "categories"
    }, {
      name: this.name,
      description: this.description
    }).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (error) => {
        console.error(error);
      }
    });

    this.dialogRef.close();

  }

  close(): void {
    this.dialogRef.close();
  }
}