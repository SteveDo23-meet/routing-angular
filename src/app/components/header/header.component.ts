import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header>
      <nav class="container">
        <div class="logo">
          <i class="fas fa-code"></i>
          <span>MyApp</span>
        </div>
        <ul>
          <li><a routerLink="/"><i class="fas fa-home"></i> Home</a></li>
          <li><a routerLink="/products"><i class="fas fa-shopping-bag"></i> Products</a></li>
          <li><a routerLink="/about/general"><i class="fas fa-info-circle"></i> About</a></li>
        </ul>
      </nav>
    </header>
  `,
  styles: [`
    header {
      background: linear-gradient(90deg,#ffefef 0%, #f0fbff 100%);
      padding: 1rem 0.6rem;
      border-bottom-left-radius: 18px;
      border-bottom-right-radius: 18px;
      box-shadow: 0 8px 30px rgba(34,48,63,0.06);
    }
    nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 1.4rem;
      font-weight: 700;
      color: #22303f;
      background: linear-gradient(135deg,#fff6f9,#f0fbff);
      padding: 0.4rem 0.7rem;
      border-radius: 12px;
    }
    .logo i {
      color: #ff6b8a;
      font-size: 1.25rem;
    }
    nav ul {
      display: flex;
      gap: 0.8rem;
      align-items: center;
    }
    nav a {
      color: #22303f;
      text-decoration: none;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.45rem 0.9rem;
      border-radius: 999px;
      background: linear-gradient(90deg,#fff,#fff0f6);
      box-shadow: 0 6px 18px rgba(17,24,39,0.04);
      transition: transform 0.18s ease, box-shadow .18s ease, filter .18s ease;
    }
    nav a:hover {
      transform: translateY(-4px) scale(1.02);
      filter: saturate(1.05) brightness(1.02);
    }
    nav i { font-size: 1.15rem; }
  `]
})
export class HeaderComponent {}