import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoPage } from './todo/components';

@Component({
  selector: 'app-root',
  imports: [ TodoPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
}
