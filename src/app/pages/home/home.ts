import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  Router,
  RouterLink  
} from '@angular/router';

import { ProductService } from '../../services/product.service';

import { ProductModel } from '../../models/product.model';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { ProductDialog } from '../../shared/components/product-dialog/product-dialog';

import { AuthService } from '../../services/auth.service';
import {ProductFormDialog}from '../../shared/components/product-form-dialog/product-form-dialog';

@Component({
  selector: 'app-home',

  standalone: true,

  imports: [
    CommonModule,
    ProductCard,
    ProductDialog,
    ProductFormDialog,
  ],

  templateUrl: './home.html',

  styleUrl: './home.css'
})
export class Home implements OnInit {
deleteProduct($event: ProductModel) {
throw new Error('Method not implemented.');
}

  private productService =
  inject(ProductService);

  private authService =
  inject(AuthService);

  private router =
  inject(Router);

  private cdr =
  inject(ChangeDetectorRef);

  showProductForm = false;

  editingProduct?:
  ProductModel;

  isAdmin = false;
  products: ProductModel[] = [];

  filteredProducts: ProductModel[] = [];

  categories: string[] = [];

  selectedCategory = 'All';

  loading = true;

  showPopover = false;
  isDeleting = false;

  selectedProduct?: ProductModel;

  showDialog = false;
  showDeleteDialog = false;
  productToDelete?: ProductModel;
  
  userName = 'Guest User';

  userEmail =
  'guest@storeflow.com';

  isLoggedIn = false;

  ngOnInit(): void {

    const user =
    this.authService.getUser();

    this.isAdmin =
    user?.role === 'Admin';
    this.getProducts();

  }

  getProducts(){

    this.loading = true;

    this.productService
    .getProducts()
    .subscribe({

      next: (response) => {

        console.log(
          'Products:',
          response
        );

        this.products =
        [...response];

        this.filteredProducts =
        [...response];

        const normalizedMap =
        new Map<string,string>();

        response.forEach(product => {

          const normalized =

            product.category
            .trim()
            .toLowerCase();

          if(
            !normalizedMap.has(
              normalized
            )
          ){

            normalizedMap.set(

              normalized,

              product.category
              .trim()

            );

          }

        });

        this.categories = [

          'All',

          ...normalizedMap.values()

        ];

        this.loading = false;

        setTimeout(() => {

          this.cdr.detectChanges();

        });

      },

      error: (error) => {

        console.error(error);

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  filterProducts(
    category: string
  ){

    this.selectedCategory =
    category;

    if(category === 'All'){

      this.filteredProducts =
      [...this.products];

      return;

    }

    const normalizedCategory =

      category
      .trim()
      .toLowerCase();

    this.filteredProducts =

      this.products.filter(

        product =>

          product.category
          .trim()
          .toLowerCase()

          ===

          normalizedCategory

      );

  }

  openCreateDialog(){

  this.editingProduct =
  undefined;

  this.showProductForm =
  true;

}

openEditDialog(
  product: ProductModel
){

  this.editingProduct =
  product;

  this.showProductForm =
  true;

}

closeProductForm(){

  this.showProductForm =
  false;

}

reloadProducts(){

  this.showProductForm =
  false;

  this.products = [];

  this.filteredProducts = [];

  this.productService['productsCache'] = [];

  this.getProducts();

}

confirmDelete(){

  if(!this.productToDelete){

    return;

  }

  this.isDeleting = true;

  this.productService
  .deleteProduct(
    this.productToDelete.id
  )
  .subscribe({

    next: () => {

      this.isDeleting = false;

      this.showDeleteDialog = false;

      this.productToDelete = undefined;

      this.reloadProducts();

      this.cdr.detectChanges();

    },

    error: (error) => {

      console.error(error);

      this.isDeleting = false;

    }

  });

}

cancelDelete(){

  if(this.isDeleting){

    return;

  }

  this.showDeleteDialog = false;

  this.productToDelete = undefined;

}

openDeleteDialog(
  product: ProductModel
){

  this.productToDelete =
  product;

  this.showDeleteDialog =
  true;

}

  openDialog(
    product: ProductModel
  ){

    this.selectedProduct =
    product;

    this.showDialog = true;

  }

  closeDialog(){

    this.showDialog = false;

  }

  Logout(){

    this.authService.logout();

    this.router.navigate([
      '/login'
    ]);

  }

}