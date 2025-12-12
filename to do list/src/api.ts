import { Todo } from './types';

// API adapter interface for future backend integration
export interface TodoAPI {
    fetchTodos: () => Promise<Todo[]>;
    createTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'order'>) => Promise<Todo>;
    updateTodo: (id: string, updates: Partial<Todo>) => Promise<Todo>;
    deleteTodo: (id: string) => Promise<void>;
    bulkDelete: (ids: string[]) => Promise<void>;
    bulkUpdate: (ids: string[], updates: Partial<Todo>) => Promise<void>;
}

// Mock API implementation (can be replaced with real API calls)
export const mockAPI: TodoAPI = {
    fetchTodos: async () => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 100));
        return [];
    },

    createTodo: async (todo) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        return {
            ...todo,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            order: 0
        };
    },

    updateTodo: async (id, updates) => {
        await new Promise(resolve => setTimeout(resolve, 100));
        return { id, ...updates } as Todo;
    },

    deleteTodo: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 100));
    },

    bulkDelete: async (ids) => {
        await new Promise(resolve => setTimeout(resolve, 100));
    },

    bulkUpdate: async (ids, updates) => {
        await new Promise(resolve => setTimeout(resolve, 100));
    }
};
