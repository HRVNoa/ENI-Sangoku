import { Component } from '@angular/core';
import {ListCharacters} from '../../components/list-characters/list-characters';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    ListCharacters
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {

}
