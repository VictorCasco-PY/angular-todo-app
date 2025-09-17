import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-form',
  imports: [FormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.scss'
})
export class TodoForm {
  private todoService = inject(TodoService);
  
  newTodoText = signal('');
  isSubmitting = signal(false);

  onSubmit(): void {
    const text = this.newTodoText().trim();
    
    if (!text) {
      return;
    }

    this.isSubmitting.set(true);
    
    try {
      this.todoService.addTodo(text);
      this.newTodoText.set('');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onSubmit();
    }
  }
}
