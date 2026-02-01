import { Component, inject, signal } from '@angular/core';
import { TodoService } from '../../services/todo-service';
@Component({
  selector: 'app-todo-header',
  imports: [],
  templateUrl: './todo-header.html',
  styleUrl: './todo-header.css',
})
export class TodoHeader {

  private todoService = inject(TodoService)

  public formModel = signal({
    description: ''
  })

  addTodo () {
    const value = this.formModel().description
    if(value.trim().length > 0) {
      this.todoService.addTodo(value)
    }
    this.formModel.set({
    description: ''
  })

  }


}
