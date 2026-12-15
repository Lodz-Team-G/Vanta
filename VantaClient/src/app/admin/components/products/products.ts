import { Component, inject, Inject } from '@angular/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Create} from './dialogs/create/create';

@Component({
  selector: 'app-products',
  imports: [MatDialogModule, MatButtonModule, Create],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  private dialog = inject(MatDialog)
  
  openCreateProductDialog(): void 
  {
    this.dialog.open(Create, {
      width: '100px',
      maxWidth: '95vw'
      });
  }
}
