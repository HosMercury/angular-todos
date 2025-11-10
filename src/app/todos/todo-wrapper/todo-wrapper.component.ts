import { Component, signal } from '@angular/core';
import { Todo, TodoItemsComponent } from '../todo-items/todo-items.component';
import { TodosService } from '../todo-items/todos.service';

@Component({
  selector: 'app-todo-wrapper',
  imports: [TodoItemsComponent],
  templateUrl: './todo-wrapper.component.html',
  styleUrl: './todo-wrapper.component.css',
})
export class TodoWrapperComponent {
  constructor(public todoService: TodosService) {}

  newTodo = signal('');

  addTodo() {
    this.todoService.addTodo({
      id: Date.now(),
      text: this.newTodo(),
      completed: false,
    });
    this.newTodo.set('');
  }
}
