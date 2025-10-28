import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer>
      <div class="container">
        <div class="footer-content">
          <div class="copyright">
            <p><i class="far fa-copyright"></i> 2025 My Angular App. All rights reserved.</p>
          </div>
          <div class="social-links">
            <a href="#"><i class="fab fa-github"></i></a>
            <a href="#"><i class="fab fa-linkedin"></i></a>
            <a href="#"><i class="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    footer {
      background: linear-gradient(180deg,#fff8f9, #f0fbff);
      color: #22303f;
      padding: 1.1rem 0;
      position: fixed;
      bottom: 16px;
      left: 12px;
      right: 12px;
      border-radius: 14px;
      width: auto;
      box-shadow: 0 15px 40px rgba(34,48,63,0.08);
    }
    .footer-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .copyright {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 600;
    }
    .social-links { display: flex; gap: 1rem; }
    .social-links a {
      color: #22303f;
      font-size: 1.25rem;
      padding: 0.35rem;
      border-radius: 8px;
      transition: transform .18s ease, background .18s ease;
    }
    .social-links a:hover {
      transform: translateY(-6px) scale(1.05);
      background: rgba(255,107,138,0.08);
    }
  `]
})
export class FooterComponent {}