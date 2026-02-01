import { Component, inject, Injectable } from '@angular/core';

import { TodoService } from '../../services/todo-service';
import { TodoList } from '../todo-list/todo-list';
import { TodoFooter } from '../todo-footer/todo-footer';
import { TodoHeader } from '../todo-header/todo-header';


@Component({
  selector: 'app-todo-page',
  imports: [TodoList, TodoFooter, TodoHeader],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodoPage {
  todoService = inject(TodoService)

}
