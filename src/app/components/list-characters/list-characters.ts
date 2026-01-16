import { Component } from '@angular/core';
import {Character} from '../../interfaces/character';
import {ApiService} from '../../services/api-service';
import {AsyncPipe, JsonPipe} from '@angular/common';
import {Observable} from 'rxjs';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-list-characters',
  standalone: true,
  imports: [
    JsonPipe,
    AsyncPipe,
    RouterLink
  ],
  templateUrl: './list-characters.html',
  styleUrl: './list-characters.css',
})
export class ListCharacters {

  protected characters$?: Observable<{items: Character[], meta: any}>;
  protected page :number = 1;

  constructor(private apiService: ApiService ) {
    this.getCharacters(this.page);
  }

  getCharacters(page :number){
    this.characters$ = this.apiService.getCharactersByPage(page);
  }

  nextPage(page :number, totalPage :number){
    if (page > totalPage) {
      this.page = totalPage
    }else{
      this.page = page;
    }
    this.getCharacters(this.page);
  }

  previousPage(page :number){
    this.page = page;
    this.getCharacters(this.page);
  }
}
