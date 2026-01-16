import { Component } from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {ApiService} from '../../services/api-service';
import {Observable} from 'rxjs';
import {Character} from '../../interfaces/character';
import {AsyncPipe, JsonPipe} from '@angular/common';

@Component({
  selector: 'app-character-page',
  standalone: true,
  imports: [
    AsyncPipe,
    JsonPipe,
    RouterLink
  ],
  templateUrl: './character-page.html',
  styleUrl: './character-page.css',
})
export class CharacterPage {

  private id?: string|null;
  protected character$?: Observable<Character>;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    ) {
    if (this.activatedRoute.snapshot.paramMap.get("id") !== null){
      this.id = this.activatedRoute.snapshot.paramMap.get("id");
      this.character$ = apiService.getCharacterById(this.id!);
    }else{
      router.navigate(['/']);
    }
  }



}
