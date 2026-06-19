import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { LoginModel } from '../../models/login.model';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private authService =
  inject(AuthService);

  private router =
  inject(Router);

  showPassword = false;

  isLoading = false;

  loginData: LoginModel = {

    email: '',
    password: ''

  };

  login() {

    if (
      !this.loginData.email ||
      !this.loginData.password
    ) {

      alert(
        'Please fill all fields'
      );

      return;

    }

    this.isLoading = true;

    this.authService
    .login(this.loginData)
    .subscribe({

      next: (response: any) => {

        this.authService
        .saveToken(response.token);

        this.authService
        .getCurrentUser()
        .subscribe({

          next: (user) => {

            this.authService
            .saveUser(user);

            this.isLoading = false;

            this.router.navigate([
              '/'
            ]);

          },

          error: () => {

            this.isLoading = false;

            alert(
              'Unable to load user details'
            );

          }

        });

      },

      error: (error: any) => {

        this.isLoading = false;

        alert(
          error?.error?.message ||
          'Login Failed'
        );

      }

    });

  }

}