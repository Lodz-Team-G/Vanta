import { Component , inject, Inject} from '@angular/core';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';

@Component({
  selector: 'app-create',
  imports: [MatButtonModule, MatDialogModule,MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './create.html',
  styleUrl: './create.scss',
})
export class Create {
  private dialogRef = inject(MatDialogRef<Create>);

  close(): void
  {
    this.dialogRef.close();
  }
}
