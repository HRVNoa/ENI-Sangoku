import { Routes } from '@angular/router';
import {LoginPage} from './pages/login-page/login-page';
import {HomePage} from './pages/home-page/home-page';
import {CharacterPage} from './pages/character-page/character-page';
import {authGuard} from './guard/auth-guard';

export const routes: Routes = [
  {path: '', component: HomePage, canActivate: []},
  {path: 'character/:id', component: CharacterPage, canActivate: [authGuard]},
  {path: 'login', component: LoginPage},
  {path: '**', redirectTo: ''},
];
