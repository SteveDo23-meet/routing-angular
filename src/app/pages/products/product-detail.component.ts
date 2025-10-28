import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { ProductService, Product } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [NgIf, RouterLink],
  template: `
    <div *ngIf="product as p" class="product-detail">
      <div class="detail-card">
        <h2>{{ p.name }}</h2>
        <p class="category">Category: {{ p.category }}</p>
  <p class="price">Price: \${{ p.price }}</p>
        <p class="desc">{{ p.description }}</p>
        <a [routerLink]="['/products', 'list']" class="btn">Back to list</a>
      </div>
    </div>
    <div *ngIf="!product" class="not-found">
      <p>Product not found</p>
      <a [routerLink]="['/products','list']" class="btn">Back to list</a>
    </div>
  `,
  styles:[`
    .detail-card { background:#fff; padding:2rem; border-radius:8px; box-shadow:0 2px 8px rgba(0,0,0,0.06); }
    .price { color:#3498db; font-weight:700; margin:0.5rem 0; }
    .category { color:#7f8c8d; }
    .not-found { padding:2rem; text-align:center; }
    .btn { display:inline-block; padding:0.5rem 0.8rem; background:#3498db; color:#fff; border-radius:6px; text-decoration:none; }
  `]
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;

  constructor(private route: ActivatedRoute, private svc: ProductService) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['id']);
      this.product = this.svc.getById(id);
    });
  }
}
