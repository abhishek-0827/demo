import React, { useState } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { useTodos } from '../TodoContext';
import { Todo, Priority } from '../types';
import { formatDistanceToNow, isPast, parseISO } from 'date-fns';
import './TodoItem.css';

interface TodoItemProps {
    todo: Todo;
    index: number;
    isSelected: boolean;
    onToggleSelect: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, index, isSelected, onToggleSelect }) => {
    const { toggleTodo, deleteTodo, updateTodo } = useTodos();
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (editText.trim()) {
            updateTodo(todo.id, { text: editText.trim() });
            setIsEditing(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    const isOverdue = todo.dueDate && isPast(parseISO(todo.dueDate)) && !todo.completed;

    return (
        <Draggable draggableId={todo.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`todo-item glass ${todo.completed ? 'completed' : ''} ${snapshot.isDragging ? 'dragging' : ''
                        } ${isSelected ? 'selected' : ''} ${isOverdue ? 'overdue' : ''}`}
                >
                    <div className="todo-item-main">
                        <input
                            type="checkbox"
                            className="checkbox select-checkbox"
                            checked={isSelected}
                            onChange={() => onToggleSelect(todo.id)}
                            onClick={(e) => e.stopPropagation()}
                        />

                        <button
                            className="drag-handle"
                            aria-label="Drag to reorder"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <circle cx="4" cy="4" r="1.5" fill="currentColor" />
                                <circle cx="4" cy="8" r="1.5" fill="currentColor" />
                                <circle cx="4" cy="12" r="1.5" fill="currentColor" />
                                <circle cx="12" cy="4" r="1.5" fill="currentColor" />
                                <circle cx="12" cy="8" r="1.5" fill="currentColor" />
                                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                            </svg>
                        </button>

                        <input
                            type="checkbox"
                            className="checkbox todo-checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />

                        {isEditing ? (
                            <input
                                type="text"
                                className="input edit-input"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onBlur={handleSave}
                                onKeyDown={handleKeyDown}
                                autoFocus
                            />
                        ) : (
                            <span
                                className="todo-text"
                                onDoubleClick={() => !todo.completed && setIsEditing(true)}
                            >
                                {todo.text}
                            </span>
                        )}
                    </div>

                    <div className="todo-item-meta">
                        <div className="todo-meta-left">
                            {todo.tags.length > 0 && (
                                <div className="todo-tags">
                                    {todo.tags.map(tag => (
                                        <span key={tag} className="tag">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <span className={`priority-badge priority-${todo.priority}`}>
                                {todo.priority}
                            </span>

                            {todo.dueDate && (
                                <span className={`due-date ${isOverdue ? 'overdue-text' : ''}`}>
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M11 2V1M5 2V1M2 6H14M3 3H13C13.5523 3 14 3.44772 14 4V14C14 14.5523 13.5523 15 13 15H3C2.44772 15 2 14.5523 2 14V4C2 3.44772 2.44772 3 3 3Z"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    {formatDistanceToNow(parseISO(todo.dueDate), { addSuffix: true })}
                                </span>
                            )}
                        </div>

                        <button
                            className="btn btn-ghost delete-btn"
                            onClick={() => deleteTodo(todo.id)}
                            aria-label="Delete todo"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    d="M2 4H14M6 4V2.5C6 2.22386 6.22386 2 6.5 2H9.5C9.77614 2 10 2.22386 10 2.5V4M12.5 4V13.5C12.5 13.7761 12.2761 14 12 14H4C3.72386 14 3.5 13.7761 3.5 13.5V4"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </Draggable>
    );
};

export default TodoItem;
