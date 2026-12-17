import { Component, inject } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { HttpClientService } from '../../../services/common/http-client-service';
import { AuthService } from '../../../services/common/auth.service';

@Component({
  selector: 'app-auth-dialog',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    FormsModule
  ],
  templateUrl: './auth-dialog.html',
  styleUrl: './auth-dialog.scss',
})
export class AuthDialog {

  private dialogRef = inject(MatDialogRef<AuthDialog>);
  private httpClientService = inject(HttpClientService);
  private authService = inject(AuthService);

  isLogin: boolean = true;
  isLoading: boolean = false;
  hidePassword: boolean = true;

  firstName: string = '';
  lastName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';

  errorMessage: string = '';

  toggleMode(): void {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
    this.password = '';
    this.confirmPassword = '';
    this.hidePassword = true;
  }

  login(): void {
    if (this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    const user = {
      email: this.email.trim(),
      password: this.password
    };

    this.httpClientService.post<any>({
      controller: 'users',
      action: 'login'
    }, user).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.saveUser(response);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error?.status === 401
          ? 'Invalid email or password.'
          : 'Login failed. Please try again.';
      }
    });
  }

  register(): void {
    if (this.isLoading) return;

    this.errorMessage = '';

    if (this.password.length < 8) {
      this.errorMessage = 'Password must contain at least 8 characters.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.isLoading = true;

    const user = {
      firstName: this.firstName.trim(),
      lastName: this.lastName.trim(),
      email: this.email.trim(),
      password: this.password
    };

    this.httpClientService.post<any>({
      controller: 'users'
    }, user).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.saveUser(response);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error?.status === 409
          ? 'Email already exists.'
          : 'Registration failed. Please try again.';
      }
    });
  }

  private saveUser(response: any): void {
    this.authService.setUser({
      id: response.id,
      firstName: response.firstName,
      lastName: response.lastName,
      email: response.email
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}