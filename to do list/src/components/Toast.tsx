import React, { useEffect, useState } from 'react';
import { useTodos } from '../TodoContext';
import './Toast.css';

const Toast: React.FC = () => {
    const { undoDelete } = useTodos();
    const [show, setShow] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const handleDelete = () => {
            setMessage('Task deleted');
            setShow(true);
            setTimeout(() => setShow(false), 10000);
        };

        // Listen for custom delete events
        window.addEventListener('todo-deleted' as any, handleDelete);
        return () => window.removeEventListener('todo-deleted' as any, handleDelete);
    }, []);

    const handleUndo = () => {
        undoDelete();
        setShow(false);
    };

    if (!show) return null;

    return (
        <div className="toast glass">
            <span className="toast-message">{message}</span>
            <button className="btn btn-primary toast-btn" onClick={handleUndo}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                        d="M3 8H13M3 8L6 5M3 8L6 11"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
                Undo
            </button>
            <button className="toast-close" onClick={() => setShow(false)} aria-label="Close">
                ×
            </button>
        </div>
    );
};

export default Toast;
