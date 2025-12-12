import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Todo, TodoContextType, FilterType, Priority, DeletedTodo } from './types';
import { storage } from './storage';

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const useTodos = () => {
    const context = useContext(TodoContext);
    if (!context) {
        throw new Error('useTodos must be used within TodoProvider');
    }
    return context;
};

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [filter, setFilter] = useState<FilterType>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [deletedTodos, setDeletedTodos] = useState<DeletedTodo[]>([]);

    // Load todos from localStorage on mount
    useEffect(() => {
        const savedTodos = storage.getTodos();
        setTodos(savedTodos);
    }, []);

    // Save todos to localStorage whenever they change
    useEffect(() => {
        if (todos.length > 0 || storage.getTodos().length > 0) {
            storage.saveTodos(todos);
        }
    }, [todos]);

    const addTodo = useCallback((text: string, tags: string[], priority: Priority, dueDate: string | null) => {
        const newTodo: Todo = {
            id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
            text,
            completed: false,
            tags,
            priority,
            dueDate,
            createdAt: new Date().toISOString(),
            order: todos.length
        };
        setTodos(prev => [...prev, newTodo]);
    }, [todos.length]);

    const toggleTodo = useCallback((id: string) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }, []);

    const deleteTodo = useCallback((id: string) => {
        const todoToDelete = todos.find(t => t.id === id);
        if (todoToDelete) {
            setDeletedTodos(prev => [...prev, { todo: todoToDelete, timestamp: Date.now() }]);
            setTodos(prev => prev.filter(todo => todo.id !== id));
        }
    }, [todos]);

    const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, ...updates } : todo
        ));
    }, []);

    const reorderTodos = useCallback((startIndex: number, endIndex: number) => {
        setTodos(prev => {
            const result = Array.from(prev);
            const [removed] = result.splice(startIndex, 1);
            result.splice(endIndex, 0, removed);
            return result.map((todo, index) => ({ ...todo, order: index }));
        });
    }, []);

    const bulkDelete = useCallback((ids: string[]) => {
        const todosToDelete = todos.filter(t => ids.includes(t.id));
        setDeletedTodos(prev => [
            ...prev,
            ...todosToDelete.map(todo => ({ todo, timestamp: Date.now() }))
        ]);
        setTodos(prev => prev.filter(todo => !ids.includes(todo.id)));
    }, [todos]);

    const bulkComplete = useCallback((ids: string[]) => {
        setTodos(prev => prev.map(todo =>
            ids.includes(todo.id) ? { ...todo, completed: true } : todo
        ));
    }, []);

    const undoDelete = useCallback(() => {
        if (deletedTodos.length > 0) {
            const recentDeleted = deletedTodos[deletedTodos.length - 1];
            // Only allow undo within 10 seconds
            if (Date.now() - recentDeleted.timestamp < 10000) {
                setTodos(prev => [...prev, recentDeleted.todo]);
                setDeletedTodos(prev => prev.slice(0, -1));
            }
        }
    }, [deletedTodos]);

    const value: TodoContextType = {
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        updateTodo,
        reorderTodos,
        bulkDelete,
        bulkComplete,
        undoDelete,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        selectedTags,
        setSelectedTags
    };

    return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
