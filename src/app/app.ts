import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListeSignalement } from './liste-signalement/liste-signalement';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListeSignalement,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet_transverse_agent');
}
