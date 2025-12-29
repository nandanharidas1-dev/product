
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../apiservice';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product {
  products: any[] = [];
  newProduct: any = { title: '', price: 0, description: '', image: '' };

  constructor(private apiservice: Apiservice) {}

  ngOnInit(): void {
    this.apiservice.getProduct().subscribe((data: any) => {
      this.products = data || [];
    });
  }

  addProduct() {
    const nextId = this.products.length ? Math.max(...this.products.map(p => p.id || 0)) + 1 : 1;
    const product = { ...this.newProduct, id: nextId };
    this.products = [product, ...this.products];
    this.newProduct = { title: '', price: 0, description: '', image: '' };
  }

  trackById(index: number, item: any) {
    return item.id || index;
  }
}





