import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchComponent } from "./search/search";

@Component({
  selector: 'app-root',
  imports: [SearchComponent],
  template: `<app-search></app-search>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
