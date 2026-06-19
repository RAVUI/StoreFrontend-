import {
  Component,
  Input,
  Output,
  EventEmitter,
  inject,
  ChangeDetectorRef
}
from '@angular/core';

import { CommonModule }
from '@angular/common';

import {
  Router
}
from '@angular/router';

import {
  ProductModel
}
from '../../../models/product.model';

import {
  CartService
}
from '../../../services/cart.service';

import { AuthService }
from '../../../services/auth.service';
import { CartItemModel }
from '../../../models/cart-item.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {

  private router =
  inject(Router);

  private cartService =
  inject(CartService);

  private authService =
  inject(AuthService);
   
  isAdmin = false;
  cartItems: CartItemModel[] = [];
  private cdr =
  inject(ChangeDetectorRef);

  @Input()
  product!: ProductModel;

  @Output()
  productClick =
  new EventEmitter<ProductModel>();
  @Output()
  editClick =
  new EventEmitter<ProductModel>();

  @Output()
  deleteClick =
  new EventEmitter<ProductModel>();

  openProduct(){

    this.productClick.emit(
      this.product
    );

  }

  editProduct(){

  this.editClick.emit(
    this.product
  );

}

constructor(){

  const user =
  this.authService.getUser();

  this.isAdmin =
  user?.role === 'Admin';
  this.cartService
.getCartItems()
.subscribe({

  next: (response) => {

    this.cartItems =
    response.cartItems;
    this. cdr.detectChanges();

  }

});

}

deleteProduct(){

  this.deleteClick.emit(
    this.product
  );

}

getQuantity(): number {

  const item =
  this.cartItems.find(

    x =>

    x.productId ===
    this.product.id
    

  );

  return item?.quantity ?? 0;
}

increaseQuantity(){

  const item =
  this.cartItems.find(

    x =>

    x.productId ===
    this.product.id

  );

  if(!item){

    return;

  }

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
decreaseQuantity(){

  const item =
  this.cartItems.find(

    x =>

    x.productId ===
    this.product.id

  );

  if(!item){

    return;

  }

  if(item.quantity === 1){

    this.cartService
    .removeCartItem(
      item.productId
    )
    .subscribe(() => {

      this.cartItems =
      this.cartItems.filter(

        x =>

        x.productId !==
        item.productId

      );

    });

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
  addToCart(){

    const token =
    localStorage.getItem('token');

    if(!token){

      this.router.navigate([
        '/login'
      ]);

      return;

    }

    this.cartService
    .addToCart({

      productId:
      this.product.id,

      quantity: 1

    })
    .subscribe({

      next: () => {

  this.cartItems.push({

    productId:
    this.product.id,

    productName:
    this.product.productName,

    imageBase64:
    this.product.imageBase64,

    price:
    this.product.price,

    quantity:1

  });

},
      error: (err) => {

        console.error(err);

        alert(
          'Unable to add product'
        );

      }

    });

  }

}