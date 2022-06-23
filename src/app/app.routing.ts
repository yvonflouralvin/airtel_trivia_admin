import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

export const AppRoutes: Routes = [
  {
    path: '',
    component: LoginComponent,
    pathMatch: 'full',
  }, {
    path: '',
    component: AdminLayoutComponent,
    children: [
        {
      path: '',
      loadChildren: './layouts/admin-layout/admin-layout.module#AdminLayoutModule'
  }]},
  {
    path: '**',
    redirectTo: 'dashboard'
  },
  {
    path: '**',
    redirectTo: 'product-catalog'
  },
  {
    path: '**',
    redirectTo: 'orders'
  },
  {
    path: '**',
    redirectTo: 'product-Q&A'
  },
  {
    path: '**',
    redirectTo: 'add-product'
  }
]
