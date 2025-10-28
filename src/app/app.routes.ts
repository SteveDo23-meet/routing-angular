import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ElectronicsComponent } from './pages/products/electronics/electronics.component';
import { ClothingComponent } from './pages/products/clothing/clothing.component';
import { AboutComponent } from './pages/about/about.component';
import { ProductListComponent } from './pages/products/product-list.component';
import { ProductDetailComponent } from './pages/products/product-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { 
    path: 'products', 
    component: ProductsComponent,
    children: [
      { path: 'list', component: ProductListComponent },
      { path: 'item/:id', component: ProductDetailComponent },
      { path: 'electronics', component: ElectronicsComponent },
      { path: 'clothing', component: ClothingComponent },
      { path: '', redirectTo: 'list', pathMatch: 'full' }
    ]
  },
  { path: 'about/:section', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
