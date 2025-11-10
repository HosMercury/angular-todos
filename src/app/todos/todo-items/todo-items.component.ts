import { Component, computed, input } from '@angular/core';
import { TodosService } from './todos.service';
import { TodoItemComponent } from '../todo-item/todo-item.component';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-items',
  imports: [TodoItemComponent],
  templateUrl: './todo-items.component.html',
  styleUrl: './todo-items.component.css',
})
export class TodoItemsComponent {
  constructor(public todosService: TodosService) {}

  todos = computed(() => this.todosService.todos());
}
