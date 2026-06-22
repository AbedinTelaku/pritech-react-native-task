import {
  createContext,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { loadStoredTasks, saveStoredTasks } from '../storage/tasksStorage';
import { Task, TaskInput } from '../types/task';

type TasksContextValue = {
  addTask: (input: TaskInput) => Task;
  deleteTask: (taskId: string) => void;
  error: string | null;
  getTaskById: (taskId: string) => Task | undefined;
  isLoading: boolean;
  tasks: Task[];
  toggleTask: (taskId: string) => void;
  updateTask: (taskId: string, input: TaskInput) => void;
};

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

function createTask(input: TaskInput): Task {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title: input.title.trim(),
    description: input.description.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function TasksProvider({ children }: PropsWithChildren) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedStorage, setHasLoadedStorage] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function hydrateTasks() {
      try {
        const storedTasks = await loadStoredTasks();

        if (isMounted) {
          setTasks(storedTasks);
          setError(null);
        }
      } catch {
        if (isMounted) {
          setError('Saved tasks could not be loaded.');
        }
      } finally {
        if (isMounted) {
          setHasLoadedStorage(true);
          setIsLoading(false);
        }
      }
    }

    hydrateTasks();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedStorage) {
      return;
    }

    saveStoredTasks(tasks).catch(() => {
      setError('Task changes could not be saved.');
    });
  }, [hasLoadedStorage, tasks]);

  const addTask = useCallback((input: TaskInput) => {
    const nextTask = createTask(input);
    setTasks((currentTasks) => [nextTask, ...currentTasks]);
    return nextTask;
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }, []);

  const updateTask = useCallback((taskId: string, input: TaskInput) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              description: input.description.trim(),
              title: input.title.trim(),
            }
          : task,
      ),
    );
  }, []);

  const getTaskById = useCallback(
    (taskId: string) => tasks.find((task) => task.id === taskId),
    [tasks],
  );

  const value = useMemo(
    () => ({
      addTask,
      deleteTask,
      error,
      getTaskById,
      isLoading,
      tasks,
      toggleTask,
      updateTask,
    }),
    [addTask, deleteTask, error, getTaskById, isLoading, tasks, toggleTask, updateTask],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks must be used inside TasksProvider.');
  }

  return context;
}
