import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo-service';
import { FilterValue, todoFilters } from '../../models/todo';

@Component({
  selector: 'app-todo-footer',
  imports: [],
  templateUrl: './todo-footer.html',
  styleUrl: './todo-footer.css',
})
export class TodoFooter {
  private todoService = inject(TodoService)
  todoFilters = todoFilters

  filter = this.todoService.filter
  pendingCount = this.todoService.pendingCount

  setFilter(filterValue: FilterValue){
    this.todoService.setFilter(filterValue)
  }
  deleteCOmpleted(){
    this.todoService.clearCompleted()
  }

}
