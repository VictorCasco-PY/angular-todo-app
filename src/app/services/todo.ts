import { Injectable, signal, computed } from '@angular/core';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos = signal<Todo[]>(this.loadTodosFromStorage());

  // Computed properties
  allTodos = computed(() => this.todos());
  completedTodos = computed(() => this.todos().filter(todo => todo.completed));
  pendingTodos = computed(() => this.todos().filter(todo => !todo.completed));
  todosCount = computed(() => this.todos().length);
  completedCount = computed(() => this.completedTodos().length);
  pendingCount = computed(() => this.pendingTodos().length);

  constructor() {}

  // CRUD Operations
  addTodo(text: string): void {
    const newTodo: Todo = {
      id: this.generateId(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    };
    
    this.todos.update(todos => [...todos, newTodo]);
    this.saveTodosToStorage();
  }

  updateTodo(id: string, updates: Partial<Todo>): void {
    this.todos.update(todos => 
      todos.map(todo => 
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
    this.saveTodosToStorage();
  }

  deleteTodo(id: string): void {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
    this.saveTodosToStorage();
  }

  toggleTodo(id: string): void {
    this.todos.update(todos => 
      todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
    this.saveTodosToStorage();
  }

  clearCompleted(): void {
    this.todos.update(todos => todos.filter(todo => !todo.completed));
    this.saveTodosToStorage();
  }

  // Filter methods
  getTodosByFilter(filter: 'all' | 'pending' | 'completed'): Todo[] {
    switch (filter) {
      case 'pending':
        return this.pendingTodos();
      case 'completed':
        return this.completedTodos();
      default:
        return this.allTodos();
    }
  }

  // Private methods
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private loadTodosFromStorage(): Todo[] {
    try {
      const stored = localStorage.getItem('angular-todos');
      if (stored) {
        const todos = JSON.parse(stored);
        // Convert createdAt strings back to Date objects
        return todos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
      }
    } catch (error) {
      console.error('Error loading todos from storage:', error);
    }
    return [];
  }

  private saveTodosToStorage(): void {
    try {
      localStorage.setItem('angular-todos', JSON.stringify(this.todos()));
    } catch (error) {
      console.error('Error saving todos to storage:', error);
    }
  }
}
