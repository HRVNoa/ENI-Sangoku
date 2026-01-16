import { Routes } from '@angular/router';
import {LoginPage} from './pages/login-page/login-page';
import {HomePage} from './pages/home-page/home-page';
import {CharacterPage} from './pages/character-page/character-page';

export const routes: Routes = [
  {path: '', component: HomePage},
  {path: 'character/:id', component: CharacterPage},
  {path: 'login', component: LoginPage},
  {path: '**', redirectTo: '/'},
];
