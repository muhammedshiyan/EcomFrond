// src/app/product-list/product-list.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService,Product } from '../../services/product';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html'
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
  this.productService.getProducts().subscribe({
    next: (data) => this.products = data,
    error: (err: HttpErrorResponse) => {
      console.error('Error loading products', err);
      // You can access specific error details here, for example:
      if (err.error instanceof ErrorEvent) {
        // Client-side or network error
        console.error('An error occurred:', err.error.message);
      } else {
        // Backend returned an unsuccessful response code
        console.error(`Backend returned code ${err.status}, body was: ${err.error}`);
      }
    }
  });
}
}