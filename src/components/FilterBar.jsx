import useStore from '../store/store';

const FilterBar = ({ categories }) => {
    const { selectedCategory, setSelectedCategory, sortBy, setSortBy, products } = useStore();

    return (
        <div className="space-y-4">
            {/* Filter Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl" style={{ background: 'var(--bg-gradient)' }}>
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                            Filters & Sorting
                        </h3>
                        <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                            {products.length} products found
                        </p>
                    </div>
                </div>
            </div>

            {/* Filter Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category Filter */}
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                        style={{ color: 'var(--text-secondary)' }}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        Category
                    </label>
                    <div className="relative group">
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="appearance-none w-full px-5 py-4 pr-12 rounded-xl font-semibold focus:outline-none transition-all duration-300 cursor-pointer"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '3px solid var(--border-color)',
                                color: 'var(--text-primary)',
                                boxShadow: 'var(--shadow-md)',
                            }}
                        >
                            <option value="all">🏪 All Categories</option>
                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {getCategoryIcon(category)} {category.charAt(0).toUpperCase() + category.slice(1)}
                                </option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: 'var(--bg-gradient)' }}>
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                        {/* Hover Effect */}
                        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{ boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)' }}></div>
                    </div>
                </div>

                {/* Sort Filter */}
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                        style={{ color: 'var(--text-secondary)' }}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                        </svg>
                        Sort By
                    </label>
                    <div className="relative group">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="appearance-none w-full px-5 py-4 pr-12 rounded-xl font-semibold focus:outline-none transition-all duration-300 cursor-pointer"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '3px solid var(--border-color)',
                                color: 'var(--text-primary)',
                                boxShadow: 'var(--shadow-md)',
                            }}
                        >
                            <option value="default">✨ Featured Products</option>
                            <option value="price-low">💰 Price: Low to High</option>
                            <option value="price-high">💎 Price: High to Low</option>
                            <option value="rating">⭐ Highest Rated</option>
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                            <div className="p-1.5 rounded-lg" style={{ backgroundColor: 'var(--bg-gradient)' }}>
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                                </svg>
                            </div>
                        </div>
                        {/* Hover Effect */}
                        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                            style={{ boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)' }}></div>
                    </div>
                </div>
            </div>

            {/* Active Filters */}
            {(selectedCategory !== 'all' || sortBy !== 'default') && (
                <div className="flex flex-wrap items-center gap-2 pt-2 animate-slideDown">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                        Active:
                    </span>
                    {selectedCategory !== 'all' && (
                        <button
                            onClick={() => setSelectedCategory('all')}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 hover:scale-105 transition-transform duration-200"
                            style={{
                                background: 'var(--bg-gradient)',
                                color: 'white',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            {selectedCategory}
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                    {sortBy !== 'default' && (
                        <button
                            onClick={() => setSortBy('default')}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 hover:scale-105 transition-transform duration-200"
                            style={{
                                background: 'var(--bg-gradient)',
                                color: 'white',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            {sortBy === 'price-low' ? 'Price ↑' : sortBy === 'price-high' ? 'Price ↓' : 'Rating'}
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

// Helper function for category icons
const getCategoryIcon = (category) => {
    const icons = {
        'electronics': '📱',
        'clothing': '👕',
        'books': '📚',
        'home': '🏠',
        'sports': '⚽',
        'beauty': '💄',
        'toys': '🧸',
        'food': '🍔',
        'smartphones': '📱',
        'laptops': '💻',
        'fragrances': '🌸',
        'skincare': '✨',
        'groceries': '🛒',
        'furniture': '🪑',
        'tops': '👔',
        'womens-dresses': '👗',
        'mens-shirts': '👔',
        'womens-shoes': '👠',
        'mens-shoes': '👞',
        'womens-watches': '⌚',
        'mens-watches': '⌚',
        'womens-bags': '👜',
        'womens-jewellery': '💍',
        'sunglasses': '🕶️',
        'automotive': '🚗',
        'motorcycle': '🏍️',
        'lighting': '💡'
    };
    return icons[category.toLowerCase()] || '🏷️';
};

export default FilterBar;
