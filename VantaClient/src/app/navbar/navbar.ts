import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthDialog } from '../ui/components/auth-dialog/auth-dialog';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-navbar',
  imports: [MatIconModule, MatButtonModule, MatMenuModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar 
{

  private dialog = inject(MatDialog);

  currentUser: any = null;

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {

    const user = localStorage.getItem("user");

    this.currentUser = user ? JSON.parse(user) : null;

  }

  openAuthDialog(): void {

    const dialogRef = this.dialog.open(AuthDialog, {
      width: '450px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe(() => {
      this.loadUser();
    });

  }

  logout(): void {

    localStorage.removeItem("user");

    this.currentUser = null;

  }
}
