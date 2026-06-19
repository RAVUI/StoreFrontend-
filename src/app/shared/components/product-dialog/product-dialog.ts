import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProductModel }
from '../../../models/product.model';

@Component({
  selector: 'app-product-dialog',

  standalone: true,

  imports: [
    CommonModule
  ],

  templateUrl: './product-dialog.html',

  styleUrl: './product-dialog.css'
})
export class ProductDialog {

  @Input()
  product!: ProductModel;

  @Output()
  close =
  new EventEmitter<void>();

}