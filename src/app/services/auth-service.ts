import { Injectable } from '@angular/core';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private router: Router ) {
  }

  login(pseudo :string) :void {
    const user = {pseudo: pseudo};
    localStorage.setItem("user", JSON.stringify(user));
    this.router.navigate(['/']);
  }

  logout() :void {
    localStorage.removeItem("user");
    this.router.navigate(['/login']);
  }

  isLogged() :boolean {
    const user = localStorage.getItem('user');
    return !!user;
  }

  getUser() : {pseudo : string}|null {
    if (this.isLogged()){
      return JSON.parse(localStorage.getItem('user')!);
    }
    return null;
  }

}
