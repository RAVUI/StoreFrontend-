import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductService } from '../../services/product.service';

import { ProductModel } from '../../models/product.model';

import { ProductCard } from '../../shared/components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    ProductCard
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  private productService = inject(ProductService);

  products: ProductModel[] = [];

  filteredProducts: ProductModel[] = [];

  categories: string[] = [];

  selectedCategory = 'All';

  loading = true;

  ngOnInit(): void {

    this.getProducts();

  }

  getProducts() {

  this.productService.getProducts()
  .subscribe({

    next: (response) => {

      console.log(response);

      this.products = response;

      this.filteredProducts = response;

      this.categories = [

        'All',

        ...new Set(
          response.map(x => x.category)
        )

      ];

      this.loading = false;

    },

    error: (error) => {

      console.log(error);

      this.loading = false;

    }

  });

}
  filterProducts(category: string) {

    this.selectedCategory = category;

    if (category === 'All') {

      this.filteredProducts = this.products;

      return;

    }

    this.filteredProducts =
      this.products.filter(
        x => x.category === category
      );

  }

}