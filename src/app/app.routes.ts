
import { Routes, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import { Layout } from './layout/layout';
import { DashboardHome } from './dashboard-home/dashboard-home';
import { MyProfile } from './my-profile/my-profile';
import { Product } from './product/product';
import { Orders } from './Orders/orders';
import { Settings } from './settings/settings';
import { Login } from './login/login';

const authguard = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (localStorage.getItem('loggedInUser')) {
    return true;
  }

  return router.createUrlTree(['/login']);
};

const loginGuard = () => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);

  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  if (localStorage.getItem('loggedInUser')) {
    return router.createUrlTree(['/']);
  }

  return true;
};

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    canActivate: [authguard],
    children: [
      { path: '', component: DashboardHome },
      { path: 'my-profile', component: MyProfile },
      { path: 'product', component: Product },
      { path: 'orders', component: Orders },
      { path: 'setting', component: Settings }
    ]
  },
  {
    path: 'login',
    component: Login,
    canActivate: [loginGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
