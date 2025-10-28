import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="container">
      <div class="products-header">
        <h1><i class="fas fa-store"></i> Our Products</h1>
        <nav class="product-nav">
          <ul>
            <li>
              <a routerLink="list">
                <i class="fas fa-list"></i>
                All
              </a>
            </li>
            <li>
              <a routerLink="electronics">
                <i class="fas fa-laptop"></i>
                Electronics
              </a>
            </li>
            <li>
              <a routerLink="clothing">
                <i class="fas fa-tshirt"></i>
                Clothing
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div class="content-area">
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
  styles: [`
    .products-header {
      background: linear-gradient(180deg,#fff #fff8f0);
      padding: 1.6rem;
      border-radius: 12px;
      margin-bottom: 1.6rem;
    }
    .products-header h1 {
      color: #22303f;
      display: flex;
      align-items: center;
      gap: 0.9rem;
      margin-bottom: 1rem;
      font-weight: 700;
    }
    .products-header h1 i { color: #ff6b8a; }
    .product-nav ul { display: flex; gap: 1rem; padding: 0; }
    .product-nav a {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.55rem 1rem;
      border-radius: 999px;
      background: linear-gradient(90deg,#fff,#fff6f8);
      color: #22303f;
      font-weight: 600;
      transition: transform .15s ease, box-shadow .15s ease;
      box-shadow: 0 8px 20px rgba(34,48,63,0.04);
    }
    .product-nav a:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 30px rgba(34,48,63,0.08);
    }
    .product-nav i { font-size: 1.05rem; }
    .content-area {
      background: linear-gradient(180deg,#ffffffcc,#ffffff);
      padding: 1.6rem;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(34,48,63,0.05);
    }
  `]
})
export class ProductsComponent {}