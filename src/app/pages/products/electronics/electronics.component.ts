import { Component } from '@angular/core';

@Component({
  selector: 'app-electronics',
  standalone: true,
  template: `
    <div class="electronics-container">
      <h2><i class="fas fa-laptop"></i> Electronics</h2>
      <div class="products-grid">
        <div class="product-card">
          <i class="fas fa-mobile-alt"></i>
          <h3>Smartphones</h3>
          <p>Latest mobile devices</p>
        </div>
        <div class="product-card">
          <i class="fas fa-laptop-code"></i>
          <h3>Laptops</h3>
          <p>Powerful computers</p>
        </div>
        <div class="product-card">
          <i class="fas fa-tablet-alt"></i>
          <h3>Tablets</h3>
          <p>Portable devices</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .electronics-container { padding: 0.8rem; }
    h2 { display: flex; align-items: center; gap: 0.5rem; color: #22303f; margin-bottom: 1.25rem; }
    .products-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.4rem; }
    .product-card {
      padding: 1.6rem;
      border-radius: 12px;
      text-align: center;
      transition: transform 0.22s cubic-bezier(.2,.9,.25,1), box-shadow 0.22s ease;
      background: linear-gradient(135deg,#fff8fb,#f0fcff);
      box-shadow: 0 8px 24px rgba(34,48,63,0.06);
    }
    .product-card:hover {
      transform: translateY(-8px) rotate(-0.6deg) scale(1.02);
      box-shadow: 0 18px 50px rgba(34,48,63,0.10);
    }
    .product-card i { font-size: 2.25rem; color: #ff6b8a; margin-bottom: 0.85rem; }
    .product-card h3 { color: #22303f; margin-bottom: 0.3rem; }
    .product-card p { color: #6b7280; }
  `]
})
export class ElectronicsComponent {}