import AsyncStorage from '@react-native-async-storage/async-storage';

import { Task } from '../types/task';

const TASKS_STORAGE_KEY = '@pritech-task-manager/tasks';

function isStoredTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.description === 'string' &&
    typeof candidate.completed === 'boolean' &&
    typeof candidate.createdAt === 'string'
  );
}

export async function loadStoredTasks() {
  const rawTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);

  if (!rawTasks) {
    return [];
  }

  const parsedTasks: unknown = JSON.parse(rawTasks);

  if (!Array.isArray(parsedTasks)) {
    return [];
  }

  return parsedTasks.filter(isStoredTask);
}

export async function saveStoredTasks(tasks: Task[]) {
  await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
}
