export interface CreateProductModel {

  productName: string;

  description: string;

  category: string;

  price: number;

  inStock: boolean;

  image: File | null;

}