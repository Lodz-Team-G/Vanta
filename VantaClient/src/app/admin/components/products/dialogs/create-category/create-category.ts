import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogContent, MatDialogActions, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { HttpClientService } from '../../../../../services/common/http-client-service';

@Component({
  selector: 'app-create-category',
  imports: [
    FormsModule,
    MatDialogContent,
    MatFormField,
    MatLabel,
    MatDialogActions,
    MatDialogModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './create-category.html',
  styleUrl: './create-category.scss',
})
export class CreateCategory {
  private dialogRef = inject(MatDialogRef<CreateCategory>);
  private httpClientService = inject(HttpClientService);

  name: string = '';
  description: string = '';

  createCategory(): void {
    const category = {
      name: this.name,
      description: this.description
    };

    this.httpClientService.post<any>({
      controller: 'categories'
    }, category).subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}