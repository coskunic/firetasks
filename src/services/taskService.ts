import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Task, TaskInput } from '../types/task';

export const taskService = {
  getTasksCollection: (userId: string) => {
    return collection(db, 'users', userId, 'tasks');
  },

  addTask: async (userId: string, title: string): Promise<string> => {
    const tasksRef = taskService.getTasksCollection(userId);
    const docRef = await addDoc(tasksRef, {
      title,
      completed: false,
      userId,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  },

  updateTask: async (userId: string, taskId: string, data: Partial<Task>): Promise<void> => {
    const taskRef = doc(db, 'users', userId, 'tasks', taskId);
    await updateDoc(taskRef, data);
  },

  deleteTask: async (userId: string, taskId: string): Promise<void> => {
    const taskRef = doc(db, 'users', userId, 'tasks', taskId);
    await deleteDoc(taskRef);
  },

  subscribeTasks: (
    userId: string,
    onUpdate: (tasks: Task[]) => void,
    onError: (error: Error) => void
  ): Unsubscribe => {
    const tasksRef = taskService.getTasksCollection(userId);
    const q = query(tasksRef, orderBy('createdAt', 'desc'));

    return onSnapshot(
      q,
      (snapshot) => {
        const tasks: Task[] = snapshot.docs.map(
          (doc) =>
            ({
              id: doc.id,
              ...doc.data(),
            }) as Task
        );
        onUpdate(tasks);
      },
      onError
    );
  },
};
