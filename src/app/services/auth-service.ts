import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  login(pseudo :string) :void {
    const user = {pseudo: pseudo};
    localStorage.setItem("user", JSON.stringify(user));
  }

  logout() :void {
    localStorage.removeItem("user");
  }

  isLogged() :boolean {
    const user = localStorage.getItem('user')
    return !!user;
  }

  getUser() : {pseudo : string}|null {
    if (this.isLogged()){
      return JSON.parse(localStorage.getItem('user')!);
    }
    return null;
  }

}
