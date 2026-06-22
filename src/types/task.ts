export type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
};

export type TaskInput = {
  title: string;
  description: string;
};

export type TaskStatusFilter = 'all' | 'active' | 'completed';

export type RemoteTaskIdea = {
  id: number;
  title: string;
};
