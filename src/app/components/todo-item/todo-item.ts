import { Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Todo } from '../../models/todo';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-item',
  imports: [FormsModule, DatePipe],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss'
})
export class TodoItem {
  private todoService = inject(TodoService);
  
  todo = input.required<Todo>();
  
  isEditing = signal(false);
  editText = signal('');

  onToggleComplete(): void {
    this.todoService.toggleTodo(this.todo().id);
  }

  onDelete(): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.todoService.deleteTodo(this.todo().id);
    }
  }

  onStartEdit(): void {
    this.isEditing.set(true);
    this.editText.set(this.todo().text);
  }

  onSaveEdit(): void {
    const text = this.editText().trim();
    if (text && text !== this.todo().text) {
      this.todoService.updateTodo(this.todo().id, { text });
    }
    this.isEditing.set(false);
  }

  onCancelEdit(): void {
    this.isEditing.set(false);
    this.editText.set('');
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onSaveEdit();
    } else if (event.key === 'Escape') {
      this.onCancelEdit();
    }
  }
}
