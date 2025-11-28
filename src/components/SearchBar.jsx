import { useState } from 'react';
import useStore from '../store/store';

const SearchBar = () => {
    const { searchQuery, setSearchQuery } = useStore();
    const [localQuery, setLocalQuery] = useState(searchQuery);
    const [isFocused, setIsFocused] = useState(false);

    const handleSearch = (e) => {
        const value = e.target.value;
        setLocalQuery(value);

        clearTimeout(window.searchTimeout);
        window.searchTimeout = setTimeout(() => {
            setSearchQuery(value);
        }, 300);
    };

    const clearSearch = () => {
        setLocalQuery('');
        setSearchQuery('');
    };

    return (
        <div className="relative w-full">
            <div className="relative group">
                {/* Search Icon */}
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none z-10">
                    <div className="relative">
                        <svg
                            className="w-6 h-6 transition-all duration-300"
                            style={{ color: isFocused ? 'var(--accent)' : 'var(--text-muted)' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        {isFocused && (
                            <div className="absolute -inset-2 rounded-full opacity-20 animate-pulse"
                                style={{ backgroundColor: 'var(--accent)' }}></div>
                        )}
                    </div>
                </div>

                {/* Input Field */}
                <input
                    type="text"
                    value={localQuery}
                    onChange={handleSearch}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Search for products, categories, brands..."
                    className="w-full pl-16 pr-16 py-5 text-base font-medium focus:outline-none transition-all duration-300 placeholder:font-normal"
                    style={{
                        backgroundColor: 'var(--bg-card)',
                        border: `3px solid ${isFocused ? 'var(--accent)' : 'var(--border-color)'}`,
                        borderRadius: '16px',
                        color: 'var(--text-primary)',
                        boxShadow: isFocused ? '0 20px 40px -10px rgba(102, 126, 234, 0.3)' : 'var(--shadow-md)',
                        transform: isFocused ? 'translateY(-2px)' : 'translateY(0)',
                    }}
                />

                {/* Clear Button */}
                {localQuery && (
                    <button
                        onClick={clearSearch}
                        className="absolute inset-y-0 right-0 pr-6 flex items-center transition-all duration-200 hover:scale-110 z-10"
                    >
                        <div className="p-2 rounded-full transition-colors duration-200"
                            style={{
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--text-secondary)'
                            }}>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </div>
                    </button>
                )}

                {/* Focus Ring Effect */}
                {isFocused && (
                    <div className="absolute -inset-1 rounded-2xl opacity-20 blur-xl transition-opacity duration-300"
                        style={{ backgroundColor: 'var(--accent)' }}></div>
                )}
            </div>

            {/* Search Stats */}
            {localQuery && (
                <div className="absolute top-full mt-3 left-0 right-0 animate-slideDown">
                    <div className="px-6 py-3 rounded-xl flex items-center gap-2"
                        style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '2px solid var(--border-color)',
                            boxShadow: 'var(--shadow-lg)'
                        }}>
                        <svg className="w-4 h-4" style={{ color: 'var(--accent)' }} fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                            Searching for "{localQuery}"...
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
