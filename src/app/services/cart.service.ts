import { Injectable, inject }
from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { Observable }
from 'rxjs';

import { environment }
from '../../../src/environment';

import { CartItemModel }
from '../models/cart-item.model';

import { CreateCartItemModel }
from '../models/create-cart-item.model';

import { UpdateCartItemModel }
from '../models/update-cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private http =
  inject(HttpClient);

  baseUrl =
  `${environment.apiUrl}/cartmanagement`;

  getCartItems():
  Observable<{

    cartItems: CartItemModel[]

  }> {

    return this.http.get<{

      cartItems: CartItemModel[]

    }>(

      this.baseUrl,

      {
        headers:
        this.getAuthHeaders()
      }

    );

  }

  addToCart(
    data: CreateCartItemModel
  ){

    return this.http.post(

      this.baseUrl,

      data,

      {
        headers:
        this.getAuthHeaders()
      }

    );

  }

  updateCartItem(

    productId: string,

    data: UpdateCartItemModel

  ){

    return this.http.put(

      `${this.baseUrl}/${productId}`,

      data,

      {
        headers:
        this.getAuthHeaders()
      }

    );

  }

  removeCartItem(
    productId: string
  ){

    return this.http.delete(

      `${this.baseUrl}/${productId}`,

      {
        headers:
        this.getAuthHeaders()
      }

    );

  }

  private getAuthHeaders():
  HttpHeaders {

    const token =
    localStorage.getItem('token');

    return new HttpHeaders({

      Authorization:
      `Bearer ${token}`

    });

  }

}