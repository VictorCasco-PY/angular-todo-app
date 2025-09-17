import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoForm } from '../todo-form/todo-form';
import { TodoItem } from '../todo-item/todo-item';
import { TodoService } from '../../services/todo';
import { Todo } from '../../models/todo';

type FilterType = 'all' | 'pending' | 'completed';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, TodoForm, TodoItem],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss'
})
export class TodoList {
  private todoService = inject(TodoService);
  
  currentFilter = signal<FilterType>('all');
  
  // Computed properties from service
  allTodos = this.todoService.allTodos;
  completedTodos = this.todoService.completedTodos;
  pendingTodos = this.todoService.pendingTodos;
  todosCount = this.todoService.todosCount;
  completedCount = this.todoService.completedCount;
  pendingCount = this.todoService.pendingCount;
  
  // Computed filtered todos
  filteredTodos = computed(() => {
    return this.todoService.getTodosByFilter(this.currentFilter());
  });
  
  // Computed stats
  hasTodos = computed(() => this.todosCount() > 0);
  hasCompletedTodos = computed(() => this.completedCount() > 0);
  allCompleted = computed(() => this.todosCount() > 0 && this.completedCount() === this.todosCount());
  
  onFilterChange(filter: FilterType): void {
    this.currentFilter.set(filter);
  }
  
  onClearCompleted(): void {
    this.todoService.clearCompleted();
  }
  
  onToggleAll(): void {
    if (this.allCompleted()) {
      // Uncheck all
      this.pendingTodos().forEach(todo => {
        this.todoService.toggleTodo(todo.id);
      });
    } else {
      // Check all pending
      this.pendingTodos().forEach(todo => {
        this.todoService.toggleTodo(todo.id);
      });
    }
  }
}
