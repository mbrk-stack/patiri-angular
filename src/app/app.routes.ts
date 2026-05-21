import {  Routes } from '@angular/router';
import { Home } from './features/home/pages/home/home';
import { NotFound } from './features/not-found/pages/not-found/not-found';
import { Register } from './features/auth/pages/register/register';
import { Login } from './features/auth/pages/login/login';
import { Cart } from './features/cart/pages/cart/cart';
import { ProductList } from './features/products/pages/product-list/product-list';
import { ProductDetails } from './features/products/pages/product-details/product-details'; 

export const routes: Routes = [
  {
    path: 'home',
    component: Home,
  },
  {
    path:'',
    component: Home,
  },
  {path:'register',component: Register},
  {path:'login',component: Login},
  {path:'cart',component: Cart},
  {path:'products',
   component: ProductList,
   children:[
    {
      path:'products/:id',
      component: ProductDetails
    }
  ]
},
  {
    path: '**',
    component: NotFound,
  },
];
