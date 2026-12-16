import { Component, Inject } from '@angular/core';
import { MatDialogContent, MatDialogActions, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-create-category',
  imports: [MatDialogContent, MatFormField, MatLabel, MatDialogActions, MatDialogModule, MatButtonModule, MatInputModule],
  templateUrl: './create-category.html',
  styleUrl: './create-category.scss',
})
export class CreateCategory 
{
  private dialogRef = Inject(MatDialogRef<CreateCategory>)
  close() 
  {
    this.dialogRef.close();
  }
}
