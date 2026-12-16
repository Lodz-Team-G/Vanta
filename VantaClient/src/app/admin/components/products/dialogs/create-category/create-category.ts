import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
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

  name: string = '';
  description: string = '';

  create(): void {
    if (!this.name.trim()) return;

    this.httpClientService.post<{ name: string; description: string }>({
      controller: 'categories'
    }, {
      name: this.name.trim(),
      description: this.description.trim()
    }).subscribe({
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