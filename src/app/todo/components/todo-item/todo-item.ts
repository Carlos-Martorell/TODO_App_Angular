import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo-service';
import { Todo } from '../../models/todo';

@Component({
  selector: 'app-todo-item',
  imports: [FormsModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {
  private todoService = inject(TodoService)
  todo = input.required<Todo>()

  isEditing = signal(false)
  //con ngModel no podmos usar signals
  textEdit = ''

  toggleTodo(): void{
    const id = this.todo().id
    this.todoService.toggleTodo(id)
    
  }
  deleteTodo(): void{
    const id = this.todo().id
    this.todoService.deleteTodo(id)
  }
  startEdit(){
    this.textEdit = this.todo().description
    this.isEditing.set(true)
    
  }
  
  saveEdit(){
    const newText = this.textEdit.trim()
    if(newText.length > 0)
    this.todoService.updateTodo(this.todo().id, newText)
    this.isEditing.set(false)
  }
  cancelEdit(){
    this.isEditing.set(false)

  }
}
