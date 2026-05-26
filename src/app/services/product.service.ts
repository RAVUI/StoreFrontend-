import { Injectable, inject } from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../src/environment';

import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  baseUrl = `${environment.apiUrl}/product`;

  getProducts(): Observable<ProductModel[]> {

    return this.http.get<ProductModel[]>(
      this.baseUrl
    );

  }

  getProductById(id: string) {

    return this.http.get<ProductModel>(
      `${this.baseUrl}/${id}`
    );

  }

  createProduct(formData: FormData) {

    return this.http.post(
      this.baseUrl,
      formData,
      {
        headers: this.getAuthHeaders()
      }
    );

  }

  updateProduct(
    id: string,
    formData: FormData
  ) {

    return this.http.put(
      `${this.baseUrl}/${id}`,
      formData,
      {
        headers: this.getAuthHeaders()
      }
    );

  }

  deleteProduct(id: string) {

    return this.http.delete(
      `${this.baseUrl}/${id}`,
      {
        headers: this.getAuthHeaders()
      }
    );

  }

  private getAuthHeaders(): HttpHeaders {

    const token =
      localStorage.getItem('token');

    return new HttpHeaders({

      Authorization: `Bearer ${token}`

    });

  }

}