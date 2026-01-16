import { Routes } from '@angular/router';
import {LoginPage} from './pages/login-page/login-page';
import {HomePage} from './pages/home-page/home-page';

export const routes: Routes = [
  {path: '', component: HomePage},
  {path: 'login', component: LoginPage},
  {path: '**', redirectTo: '/'},
];
