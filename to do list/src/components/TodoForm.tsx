import React, { useState } from 'react';
import { useTodos } from '../TodoContext';
import { Priority } from '../types';
import './TodoForm.css';

const TodoForm: React.FC = () => {
    const { addTodo } = useTodos();
    const [text, setText] = useState('');
    const [tagInput, setTagInput] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [priority, setPriority] = useState<Priority>('medium');
    const [dueDate, setDueDate] = useState('');

    const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            addTodo(text.trim(), tags, priority, dueDate || null);
            setText('');
            setTags([]);
            setPriority('medium');
            setDueDate('');
            setTagInput('');
        }
    };

    return (
        <form className="todo-form glass" onSubmit={handleSubmit}>
            <div className="form-main">
                <input
                    type="text"
                    className="input todo-input"
                    placeholder="What needs to be done?"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    autoFocus
                />
                <button type="submit" className="btn btn-primary add-btn" disabled={!text.trim()}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Add Task
                </button>
            </div>

            <div className="form-details">
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Priority</label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value as Priority)}
                            className="priority-select"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Due Date</label>
                        <input
                            type="date"
                            className="input date-input"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Tags</label>
                    <input
                        type="text"
                        className="input tag-input"
                        placeholder="Type and press Enter to add tags"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                    />
                    {tags.length > 0 && (
                        <div className="tags-list">
                            {tags.map(tag => (
                                <span key={tag} className="tag">
                                    {tag}
                                    <button
                                        type="button"
                                        className="tag-remove"
                                        onClick={() => removeTag(tag)}
                                        aria-label={`Remove ${tag}`}
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </form>
    );
};

export default TodoForm;
