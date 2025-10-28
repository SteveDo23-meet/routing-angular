import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [
    { id: 1, name: 'Smartphone X', category: 'electronics', price: 799, description: 'A powerful smartphone with great camera.' },
    { id: 2, name: 'Laptop Pro', category: 'electronics', price: 1299, description: 'Portable laptop for professionals.' },
    { id: 3, name: 'Tablet S', category: 'electronics', price: 499, description: 'Lightweight tablet for media and light work.' },
    { id: 4, name: 'Classic Tee', category: 'clothing', price: 29, description: 'Comfortable cotton t-shirt.' },
    { id: 5, name: 'Jeans Regular', category: 'clothing', price: 59, description: 'Durable and stylish jeans.' },
    { id: 6, name: 'Running Shoes', category: 'clothing', price: 89, description: 'Comfortable running shoes for all terrains.' }
  ];

  getAll() {
    return this.products.slice();
  }

  getById(id: number) {
    return this.products.find(p => p.id === id) ?? null;
  }
}
