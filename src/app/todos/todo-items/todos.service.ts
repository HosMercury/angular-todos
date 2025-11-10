import { Injectable, signal } from '@angular/core';
import { Todo } from '../todo-items/todo-items.component';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  todos = signal<Todo[]>([
    {
      id: Date.now(),
      text: 'todo 1',
      completed: false,
    },
  ]);

  addTodo(todo: Todo) {
    this.todos.update((todos) => [...todos, todo]);
  }

  removeTodo(id: number) {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }

  toggleCompleted(todo: Todo) {
    this.todos.update((list) =>
      list.map((t) =>
        t.id === todo.id ? { ...todo, completed: !t.completed } : t
      )
    );
  }
}
