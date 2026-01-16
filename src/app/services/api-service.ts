import { Injectable } from '@angular/core';
import {map, Observable} from 'rxjs';
import {Character} from '../interfaces/character';
import {HttpClient, HttpParams} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  private readonly BASE_URL :string = "https://dragonball-api.com/api";

  constructor(private http: HttpClient) {
  }

  getCharactersByPage(page : number) : Observable<{items: Character[], meta: any}> {
    const params = new HttpParams()
      .set('page', page)
    ;
    return this.http.get<any>(this.BASE_URL+"/characters", {params : params}).pipe(
      map(response => {
        return response
      })
    );
  }

  getCharacterById(id : string){
    return this.http.get<Character>(this.BASE_URL+"/characters/"+id);
  }

}
