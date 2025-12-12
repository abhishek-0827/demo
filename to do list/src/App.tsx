import React from 'react';
import { TodoProvider } from './TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filters from './components/Filters';
import Toast from './components/Toast';
import './App.css';

function App() {
    return (
        <TodoProvider>
            <div className="app">
                <header className="app-header">
                    <div className="header-content">
                        <h1 className="app-title">
                            <span className="gradient-text">TaskFlow</span>
                        </h1>
                        <p className="app-subtitle">Organize your life, one task at a time</p>
                    </div>
                </header>

                <main className="app-main">
                    <div className="container">
                        <TodoForm />
                        <Filters />
                        <TodoList />
                    </div>
                </main>

                <Toast />

                <footer className="app-footer">
                    <p>Built with React, TypeScript & ❤️</p>
                </footer>
            </div>
        </TodoProvider>
    );
}

export default App;
