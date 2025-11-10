import { Component, input } from '@angular/core';
import { Todo } from '../todo-items/todo-items.component';
import { TodosService } from '../todo-items/todos.service';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css',
})
export class TodoItemComponent {
  constructor(private todosService: TodosService) {}

  todo = input.required<Todo>();

  removeTodo() {
    this.todosService.removeTodo(this.todo().id);
  }

  toggleCompleted() {
    this.todosService.toggleCompleted(this.todo());
  }
}
