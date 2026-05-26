import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RegisterModel } from '../../models/register.model';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    RouterLink,
    CommonModule
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  private authService = inject(AuthService);

  private router = inject(Router);

  showPassword = false;

  showConfirmPassword = false;

  isLoading = false;

  confirmPassword = '';

  registerData: RegisterModel = {

    name: '',
    email: '',
    password: ''

  };

  register() {

    if (
      !this.registerData.name ||
      !this.registerData.email ||
      !this.registerData.password ||
      !this.confirmPassword
    ) {

      alert('Please fill all fields');

      return;

    }

    if (
      this.registerData.password !==
      this.confirmPassword
    ) {

      alert('Passwords do not match');

      return;

    }

    this.isLoading = true;

    this.authService.register(this.registerData)
    .subscribe({

      next: (response: any) => {

        console.log(response);

        this.authService.saveToken(response.token);

        this.isLoading = false;

        alert('Registration Success');

        this.router.navigate(['/login']);

      },

      error: (error: any) => {

        console.log(error);

        this.isLoading = false;

        alert(
          error?.error?.message ||
          'Registration Failed'
        );

      }

    });

  }

}