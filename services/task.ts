import { Injectable, computed, signal } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly tasksSignal = signal<Task[]>([
    { id: 1, title: 'Learn Angular Signals', completed: true },
    { id: 2, title: 'Learn Angular Routing', completed: false },
    { id: 3, title: 'Build Advanced Project', completed: false }
  ]);

  readonly tasks = this.tasksSignal.asReadonly();
  readonly totalTasks = computed(() => this.tasksSignal().length);
  readonly completedTasks = computed(
    () => this.tasksSignal().filter(task => task.completed).length
  );

  addTask(title: string): void {
    const task: Task = {
      id: Date.now(),
      title,
      completed: false
    };
    this.tasksSignal.update(tasks => [...tasks, task]);
  }

  toggleTask(id: number): void {
    this.tasksSignal.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  deleteTask(id: number): void {
    this.tasksSignal.update(tasks => tasks.filter(task => task.id !== id));
  }
}
