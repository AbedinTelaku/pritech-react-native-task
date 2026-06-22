import { useCallback, useEffect, useState } from 'react';

import { RemoteTaskIdea } from '../types/task';

const TASK_IDEA_API = 'https://jsonplaceholder.typicode.com/todos?_limit=5';

type JsonPlaceholderTodo = {
  id: number;
  title: string;
};

function normalizeTitle(title: string) {
  return title.charAt(0).toUpperCase() + title.slice(1);
}

export function useRemoteTaskIdeas() {
  const [ideas, setIdeas] = useState<RemoteTaskIdea[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadIdeas = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(TASK_IDEA_API);

      if (!response.ok) {
        throw new Error('Request failed');
      }

      const data: JsonPlaceholderTodo[] = await response.json();
      setIdeas(
        data.map((item) => ({
          id: item.id,
          title: normalizeTitle(item.title),
        })),
      );
    } catch {
      setError('Task ideas are unavailable right now.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadIdeas();
  }, [loadIdeas]);

  return {
    error,
    ideas,
    isLoading,
    reload: loadIdeas,
  };
}
