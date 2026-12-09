import { Component, signal } from '@angular/core';
import { Components } from './components/components';

@Component({
  imports: [Components],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ser-digital-spa');
}
