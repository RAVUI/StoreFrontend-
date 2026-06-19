import {
  Component,
  Input,
  Output,
  EventEmitter,
  inject,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormsModule
} from '@angular/forms';

import {
  ProductModel
} from '../../../models/product.model';

import {
  ProductService
} from '../../../services/product.service';

@Component({
  selector: 'app-product-form-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './product-form-dialog.html',
  styleUrl: './product-form-dialog.css'
})
export class ProductFormDialog implements OnInit {

  private productService =
  inject(ProductService);

  @Input()
  product?: ProductModel;

  @Output()
  close =
  new EventEmitter<void>();

  @Output()
  saved =
  new EventEmitter<void>();

  private cdr =
  inject(ChangeDetectorRef);

  productName = '';

  description = '';

  category = '';

  price = 0;

  inStock = true;

  imageFile:
  File | null = null;

  isEdit = false;

  ngOnInit(): void {

    if(this.product){

      this.isEdit = true;

      this.productName =
      this.product.productName;

      this.description =
      this.product.description;

      this.category =
      this.product.category;

      this.price =
      this.product.price;

      this.inStock =
      this.product.inStock;

    }

  }

  onFileSelected(event: any){

    const file =
    event.target.files[0];

    if(file){

      this.imageFile = file;

    }

  }

  save(){

    const formData =
    new FormData();

    formData.append(
      'productName',
      this.productName
    );

    formData.append(
      'description',
      this.description
    );

    formData.append(
      'category',
      this.category
    );

    formData.append(
      'price',
      this.price.toString()
    );

    formData.append(
      'inStock',
      this.inStock.toString()
    );

    if(this.imageFile){

      formData.append(
        'image',
        this.imageFile
      );

    }

    if(this.isEdit){

      this.productService
      .updateProduct(
        this.product!.id,
        formData
      )
      .subscribe({

        next: () => {

          this.saved.emit();
          this.cdr.detectChanges();

        }

      });

    } else {

      this.productService
      .createProduct(
        formData
      )
      .subscribe({

        next: () => {

          this.saved.emit();
          this.cdr.detectChanges();

        }

      });

    }

  }

  closeDialog(){

    this.close.emit();
    this.cdr.detectChanges();

  }

}