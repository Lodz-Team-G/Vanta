import { Component , inject, Inject} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-create-product',
  imports: [MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatIcon],
  templateUrl: './createProduct.html',
  styleUrl: './createProduct.scss',
})
export class CreateProduct {
  private dialogRef = inject(MatDialogRef<CreateProduct>);

  selectedImages: File[] = [];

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

  close(): void
  {
    this.dialogRef.close();
  }
}
