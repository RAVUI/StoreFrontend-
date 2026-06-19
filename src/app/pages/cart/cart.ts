import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
}
from '@angular/core';

import {
  CommonModule
}
from '@angular/common';

import {
  Router
}
from '@angular/router';

import {
  CartService
}
from '../../services/cart.service';

import {
  CartItemModel
}
from '../../models/cart-item.model';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart
implements OnInit {

  private cartService =
  inject(CartService);

  private router =
  inject(Router);
  
  private cdr =
  inject(ChangeDetectorRef);

  cartItems:
  CartItemModel[] = [];

  shipping =
  50;

  ngOnInit(): void {

    this.loadCart();

  }

  loadCart(){

    this.cartService
    .getCartItems()
    .subscribe({

      next: (response) => {

        this.cartItems =
        response.cartItems;
        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

 increase(
  item: CartItemModel
){

  item.quantity++;
  this.cartService
.updateCartItem(

  item.productId,

  {
    quantity:
    item.quantity
  }

)
.subscribe();

}


 decrease(
  item: CartItemModel
){

  if(item.quantity === 1){

    this.removeItem(item);

    return;

  }

  item.quantity--;

  this.cartService
  .updateCartItem(

    item.productId,

    {
      quantity:
      item.quantity
    }

  )
  .subscribe();

}

 removeItem(
  item: CartItemModel
){

  this.cartItems =
  this.cartItems.filter(

    x =>

    x.productId !==
    item.productId

  );

  this.cartService
  .removeCartItem(
    item.productId
  )
  .subscribe();

}

  

  get subtotal(){

    return this.cartItems
    .reduce(

      (
        total,
        item
      ) =>

        total +
        (
          item.price *
          item.quantity
        ),

      0

    );

  }

  get total(){

    if(
      this.cartItems.length
      === 0
    ){

      return 0;

    }

    return (
      this.subtotal +
      this.shipping
    );

  }

  backToHome(){

    this.router.navigate([
      '/'
    ]);
    this.cdr.detectChanges();
  }

}