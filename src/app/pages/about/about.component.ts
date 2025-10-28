import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [NgSwitch, NgSwitchCase, NgSwitchDefault],
  template: `
    <div class="container">
      <div class="about-card">
        <h1><i class="fas fa-info-circle"></i> About {{ section }}</h1>
        <div [ngSwitch]="section">
          <div *ngSwitchCase="'general'" class="about-content">
            <h2><i class="fas fa-building"></i> General Information</h2>
            <div class="info-card">
              <p>We are a company dedicated to providing quality products, with a focus on customer satisfaction and innovation.</p>
              <div class="features">
                <div class="feature">
                  <i class="fas fa-star"></i>
                  <h3>Quality</h3>
                  <p>Premium products</p>
                </div>
                <div class="feature">
                  <i class="fas fa-shipping-fast"></i>
                  <h3>Fast Delivery</h3>
                  <p>Quick shipping</p>
                </div>
                <div class="feature">
                  <i class="fas fa-headset"></i>
                  <h3>Support</h3>
                  <p>24/7 available</p>
                </div>
              </div>
            </div>
          </div>
          <div *ngSwitchCase="'team'" class="about-content">
            <h2><i class="fas fa-users"></i> Our Team</h2>
            <div class="team-grid">
              <div class="team-member">
                <i class="fas fa-user-tie"></i>
                <h3>John Doe</h3>
                <p>CEO</p>
              </div>
              <div class="team-member">
                <i class="fas fa-user-cog"></i>
                <h3>Jane Smith</h3>
                <p>CTO</p>
              </div>
              <div class="team-member">
                <i class="fas fa-user-edit"></i>
                <h3>Mike Johnson</h3>
                <p>Lead Designer</p>
              </div>
            </div>
          </div>
          <div *ngSwitchDefault class="not-found">
            <i class="fas fa-exclamation-triangle"></i>
            <p>Section not found</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-card {
      background: linear-gradient(180deg,#fff8fb,#f6fff9);
      border-radius: 14px;
      box-shadow: 0 12px 36px rgba(34,48,63,0.06);
      padding: 1.4rem;
    }
    h1 { display: flex; align-items: center; gap: 0.6rem; color: #22303f; margin-bottom: 1rem; }
    h2 { display: flex; align-items: center; gap: 0.5rem; color: #22303f; margin-bottom: 1rem; }
    .about-content { margin-top: 1rem; }
    .info-card {
      background: linear-gradient(90deg,#fff,#fffdf6);
      padding: 1.25rem;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(34,48,63,0.04);
    }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-top: 1rem; }
    .feature {
      text-align: center;
      padding: 1rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 20px rgba(34,48,63,0.04);
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    .feature:hover { transform: translateY(-8px); box-shadow: 0 18px 50px rgba(34,48,63,0.08); }
    .feature i { font-size: 1.9rem; color: #ff6b8a; margin-bottom: 0.6rem; }
    .team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 1rem; }
    .team-member {
      text-align: center;
      padding: 1rem;
      background: linear-gradient(90deg,#fff,#f6fff9);
      border-radius: 12px;
      transition: transform .18s ease, box-shadow .18s ease;
    }
    .team-member:hover { transform: translateY(-8px); box-shadow: 0 18px 50px rgba(34,48,63,0.08); }
    .team-member i { font-size: 2.2rem; color: #7bd389; margin-bottom: 0.6rem; }
    .not-found { text-align: center; padding: 2rem; color: #f05a5a; }
    .not-found i { font-size: 2.2rem; margin-bottom: 0.6rem; }
  `]
})
export class AboutComponent implements OnInit {
  section: string = 'general';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.section = params['section'];
    });
  }
}