export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: any;
  userId: string;
}

export type TaskInput = Omit<Task, 'id' | 'createdAt'>;
