import { computed, effect, Injectable, signal } from '@angular/core';
import { FilterValue, Todo, todoFilters } from '../models/todo';
import {v4 as uuid} from 'uuid'

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todosSignal = signal<Todo[]>([])
  private filterSignal = signal<FilterValue>('all')

  readonly todos = this.todosSignal.asReadonly()
  readonly filter = this.filterSignal.asReadonly()

  readonly filtersTodo = computed(() => {
    const allTodos = this.todosSignal()
    const filter = this.filterSignal()

    switch(filter){
      case 'completed':
        return allTodos.filter(el => el.done)
      case 'pending':
        return allTodos.filter(el => !el.done)
      default:
        return allTodos 
    }

  })

  readonly pendingCount = computed(() => {
    return this.todosSignal().filter(el => !el.done).length
  })

  constructor(){
    this.loadTodos()
    effect(() => {
      localStorage.setItem('todos',JSON.stringify(this.todosSignal()))
    })
  }

  addTodo(description: string){
    if(!description.trim()) return;

    const newTodo: Todo = {
      id : uuid(), 
      description : description.trim(),
      done : false,
      createdAt : Date.now(),
    }
    console.log({newTodo});
    this.todosSignal.update(todos => [...todos, newTodo])
    // Con .set() sería:
    // const current = this.todosSignal(); // Lee primero
    // this.todosSignal.set([...current, newTodo]); // Sobrescribe
  }
  deleteTodo(id: string){
    this.todosSignal.update(todos => todos.filter(el => el.id !== id))
  }
  toggleTodo(id: string){
    this.todosSignal.update(todos => 
      todos.map((todo) => 
        todo.id === id 
        ? {...todo, done: !todo.done } 
        :  todo)
    )
  }
  updateTodo(id:string, description: string){
    if(!description.trim()) return

    this.todosSignal.update(todos => 
      todos.map( todo => 
        todo.id === id 
        ? {...todo, description: description}
        : todo
      )
    )


  }
  setFilter(filter: FilterValue):void{
    this.filterSignal.set(filter)
  }
  clearCompleted(){
    this.todosSignal.update(todos => 
      todos.filter(todo => !todo.done)
    )
  }

  // saveTodos() NO HACE FALTA
  // Porque ya lo hace el effect() en el constructor

  loadTodos():void {
    try {
      const todos = localStorage.getItem('todos')
      if(todos){
      const parseTodos = JSON.parse(todos) 
      this.todosSignal.set(parseTodos)
      }

    }catch (error){
      console.log('No se ha podido cargar LocalStorage:', error);
      this.todosSignal.set([])
    }
  }
}
