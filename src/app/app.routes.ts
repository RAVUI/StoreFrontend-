import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Home } from './pages/home/home';
import { Cart } from './pages/cart/cart';
import { MainLayout } from './layouts/main-layout/main-layout';

export const routes: Routes = [

  {
  path: '',
  component: MainLayout,
  children: [

    {
      path: '',
      component: Home
    },

    {
      path: 'cart',
      component: Cart
    }

  ]
},

{
  path: 'login',
  component: Login
},

{
  path: 'register',
  component: Register
}

];
