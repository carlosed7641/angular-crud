import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { UnauthGuard } from './guards/unauth.guard';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'user',
    canActivate: [AuthGuard],
    children: [
      {
        path: 'add',
        loadComponent: () => import('./pages/user-add-edit-page/user-add-edit-page.component').then(m => m.UserAddEditPageComponent)
      },
      {
        path: 'edit/:id',
        loadComponent: () => import('./pages/user-add-edit-page/user-add-edit-page.component').then(m => m.UserAddEditPageComponent)
      },
      {
        path: '**',
        redirectTo: 'add'
      }
    ]
  },
  {
    path: 'login',
    component: LoginPageComponent,
    canActivate: [UnauthGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
