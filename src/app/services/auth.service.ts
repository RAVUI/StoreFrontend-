import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { environment } from '../../../src/environment';

import { LoginModel } from '../models/login.model';
import { RegisterModel } from '../models/register.model';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private router = inject(Router);

  baseUrl = `${environment.apiUrl}/auth`;

  login(data: LoginModel) {

    return this.http.post<any>(
      `${this.baseUrl}/login`,
      data
    );

  }

  register(data: RegisterModel) {

    return this.http.post<any>(
      `${this.baseUrl}/register`,
      data
    );

  }

  saveToken(token: string) {

    localStorage.setItem(
      'token',
      token
    );

  }

  getToken() {

    return localStorage.getItem(
      'token'
    );

  }

  saveUser(user: UserModel) {

    localStorage.setItem(
      'user',
      JSON.stringify(user)
    );

  }

  getUser(): UserModel | null {

    const user =
    localStorage.getItem('user');

    return user
      ? JSON.parse(user)
      : null;

  }

  clearStorage() {

    localStorage.removeItem(
      'token'
    );

    localStorage.removeItem(
      'user'
    );

  }

  logout() {

    this.clearStorage();

    this.router.navigate([
      '/login'
    ]);

  }

  getCurrentUser() {

    return this.http.get<UserModel>(
      `${environment.apiUrl}/auth/getuser`
    );

  }

}