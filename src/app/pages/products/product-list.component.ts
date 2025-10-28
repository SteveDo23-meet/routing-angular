import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, NgFor],
  template: `
    <div class="product-list">
      <h2><i class="fas fa-list"></i> All Products</h2>
      <div class="products-grid">
        <div class="product-card" *ngFor="let p of products">
          <div class="product-card-top">
            <h3>{{ p.name }}</h3>
            <p class="price">\${{ p.price }}</p>
          </div>
          <p class="category">{{ p.category }}</p>
          <p class="desc">{{ p.description }}</p>
          <a [routerLink]="['/products','item', p.id]" class="btn">View</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-list h2 { display:flex; align-items:center; gap:0.5rem; margin-bottom:1rem; }
    .products-grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1.25rem; }
    .product-card { background:#fff; padding:1rem; border-radius:8px; box-shadow:0 2px 6px rgba(0,0,0,0.06); }
    .product-card-top { display:flex; justify-content:space-between; align-items:center; }
    .product-card .price { font-weight:700; color:#3498db; }
    .product-card .category { font-size:0.85rem; color:#7f8c8d; margin:0.5rem 0; }
    .product-card .desc { font-size:0.9rem; color:#555; margin-bottom:1rem; }
    .btn { display:inline-block; padding:0.5rem 0.8rem; background:#3498db; color:#fff; border-radius:6px; text-decoration:none; }
  `]
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private svc: ProductService) {
    this.products = this.svc.getAll();
  }
}
