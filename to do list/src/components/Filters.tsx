import React, { useMemo } from 'react';
import { useTodos } from '../TodoContext';
import { FilterType } from '../types';
import './Filters.css';

const Filters: React.FC = () => {
    const { filter, setFilter, searchQuery, setSearchQuery, todos, selectedTags, setSelectedTags } = useTodos();

    const allTags = useMemo(() => {
        const tagSet = new Set<string>();
        todos.forEach(todo => {
            todo.tags.forEach(tag => tagSet.add(tag));
        });
        return Array.from(tagSet).sort();
    }, [todos]);

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    const clearFilters = () => {
        setFilter('all');
        setSearchQuery('');
        setSelectedTags([]);
    };

    const hasActiveFilters = filter !== 'all' || searchQuery !== '' || selectedTags.length > 0;

    return (
        <div className="filters-container">
            <div className="search-bar glass">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="search-icon">
                    <path
                        d="M7 12C9.76142 12 12 9.76142 12 7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7C2 9.76142 4.23858 12 7 12Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    className="input search-input"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                    <button
                        className="clear-search"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>

            <div className="filter-controls glass">
                <div className="filter-group">
                    <span className="filter-label">Status:</span>
                    <div className="filter-buttons">
                        <button
                            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('all')}
                        >
                            All
                        </button>
                        <button
                            className={`btn ${filter === 'active' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('active')}
                        >
                            Active
                        </button>
                        <button
                            className={`btn ${filter === 'completed' ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setFilter('completed')}
                        >
                            Completed
                        </button>
                    </div>
                </div>

                {allTags.length > 0 && (
                    <div className="filter-group">
                        <span className="filter-label">Tags:</span>
                        <div className="tag-filters">
                            {allTags.map(tag => (
                                <button
                                    key={tag}
                                    className={`tag ${selectedTags.includes(tag) ? 'tag-active' : ''}`}
                                    onClick={() => toggleTag(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {hasActiveFilters && (
                    <button className="btn btn-ghost clear-filters" onClick={clearFilters}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        Clear Filters
                    </button>
                )}
            </div>
        </div>
    );
};

export default Filters;
