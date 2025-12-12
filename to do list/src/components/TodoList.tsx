import React, { useState, useMemo } from 'react';
import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
import { useTodos } from '../TodoContext';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList: React.FC = () => {
    const { todos, reorderTodos, filter, searchQuery, selectedTags, bulkDelete, bulkComplete } = useTodos();
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    const filteredTodos = useMemo(() => {
        return todos.filter(todo => {
            // Filter by completion status
            if (filter === 'active' && todo.completed) return false;
            if (filter === 'completed' && !todo.completed) return false;

            // Filter by search query
            if (searchQuery && !todo.text.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }

            // Filter by selected tags
            if (selectedTags.length > 0) {
                const hasMatchingTag = selectedTags.some(tag => todo.tags.includes(tag));
                if (!hasMatchingTag) return false;
            }

            return true;
        });
    }, [todos, filter, searchQuery, selectedTags]);

    const handleDragEnd = (result: DropResult) => {
        if (!result.destination) return;
        reorderTodos(result.source.index, result.destination.index);
    };

    const toggleSelect = (id: string) => {
        const newSelected = new Set(selectedIds);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedIds(newSelected);
    };

    const selectAll = () => {
        if (selectedIds.size === filteredTodos.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(filteredTodos.map(t => t.id)));
        }
    };

    const handleBulkDelete = () => {
        if (selectedIds.size > 0) {
            bulkDelete(Array.from(selectedIds));
            setSelectedIds(new Set());
        }
    };

    const handleBulkComplete = () => {
        if (selectedIds.size > 0) {
            bulkComplete(Array.from(selectedIds));
            setSelectedIds(new Set());
        }
    };

    const stats = useMemo(() => {
        const total = todos.length;
        const completed = todos.filter(t => t.completed).length;
        const active = total - completed;
        return { total, completed, active };
    }, [todos]);

    if (filteredTodos.length === 0 && todos.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📝</div>
                <h3>No tasks yet</h3>
                <p>Add your first task to get started!</p>
            </div>
        );
    }

    if (filteredTodos.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>No tasks found</h3>
                <p>Try adjusting your filters or search query</p>
            </div>
        );
    }

    return (
        <div className="todo-list-container">
            {selectedIds.size > 0 && (
                <div className="bulk-actions glass">
                    <span className="bulk-count">{selectedIds.size} selected</span>
                    <div className="bulk-buttons">
                        <button className="btn btn-secondary" onClick={handleBulkComplete}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8L6 11L13 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Complete
                        </button>
                        <button className="btn btn-danger" onClick={handleBulkDelete}>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M2 4H14M6 4V2.5C6 2.22386 6.22386 2 6.5 2H9.5C9.77614 2 10 2.22386 10 2.5V4M12.5 4V13.5C12.5 13.7761 12.2761 14 12 14H4C3.72386 14 3.5 13.7761 3.5 13.5V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                            Delete
                        </button>
                    </div>
                </div>
            )}

            <div className="list-header">
                <button className="btn btn-ghost select-all-btn" onClick={selectAll}>
                    {selectedIds.size === filteredTodos.length ? 'Deselect All' : 'Select All'}
                </button>
                <div className="stats">
                    <span className="stat">
                        <span className="stat-value">{stats.active}</span> active
                    </span>
                    <span className="stat-divider">•</span>
                    <span className="stat">
                        <span className="stat-value">{stats.completed}</span> completed
                    </span>
                    <span className="stat-divider">•</span>
                    <span className="stat">
                        <span className="stat-value">{stats.total}</span> total
                    </span>
                </div>
            </div>

            <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="todos">
                    {(provided) => (
                        <div
                            {...provided.droppableProps}
                            ref={provided.innerRef}
                            className="todo-list"
                        >
                            {filteredTodos.map((todo, index) => (
                                <TodoItem
                                    key={todo.id}
                                    todo={todo}
                                    index={index}
                                    isSelected={selectedIds.has(todo.id)}
                                    onToggleSelect={toggleSelect}
                                />
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>
        </div>
    );
};

export default TodoList;
