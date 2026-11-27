import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Task {
  id: number;
  description: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h1>Task Manager</h1>

    <input
      type="text"
      [(ngModel)]="taskInput"
      placeholder="Enter a task"
      (keyup.enter)="addTask()"
    />

    <button (click)="addTask()">Add Task</button>

    <div>
      @for (task of tasks; track task.id) {
        <div class="task">
          <p
            [class.task-done]="task.done"
            (click)="toggleTask(task)"
          >
            {{ task.description }}
          </p>

          <button (click)="editTask(task)">Edit</button>
          <button (click)="deleteTask(task.id)">Delete</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .task {
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 10px 0;
    }

    .task p {
      cursor: pointer;
    }

    .task-done {
      text-decoration: line-through;
      color: gray;
    }
  `]
})
export class App {
  tasks: Task[] = [];
  taskInput = '';
  nextId = 1;

  addTask(): void {
    const description = this.taskInput.trim();

    if (!description) {
      return;
    }

    this.tasks.push({
      id: this.nextId++,
      description,
      done: false
    });

    this.taskInput = '';
  }

  editTask(task: Task): void {
    const description = prompt('Enter new task description');

    if (description !== null && description.trim() !== '') {
      task.description = description.trim();
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  toggleTask(task: Task): void {
    task.done = !task.done;
  }
}