import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ColorHighlight } from './core/directives/color-highlight';


@Component({
  selector: 'app-root',
  imports: [ColorHighlight],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
