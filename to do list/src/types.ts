export type Priority = 'low' | 'medium' | 'high';
export type FilterType = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  tags: string[];
  priority: Priority;
  dueDate: string | null;
  createdAt: string;
  order: number;
}

export interface TodoContextType {
  todos: Todo[];
  addTodo: (text: string, tags: string[], priority: Priority, dueDate: string | null) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  reorderTodos: (startIndex: number, endIndex: number) => void;
  bulkDelete: (ids: string[]) => void;
  bulkComplete: (ids: string[]) => void;
  undoDelete: () => void;
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
}

export interface DeletedTodo {
  todo: Todo;
  timestamp: number;
}
