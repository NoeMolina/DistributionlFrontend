import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'articles',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/article/articles.component').then((m) => m.ArticlesComponent),
  },
  {
    path: 'articles/:id',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/article/article-detail/article-detail.component').then(
        (m) => m.ArticleDetailComponent,
      ),
  },
  {
  path: 'pedidos',
  canActivate: [authGuard],
  loadComponent: () =>
    import('./pages/orders/orders.component').then(m => m.OrdersComponent),
},
];
