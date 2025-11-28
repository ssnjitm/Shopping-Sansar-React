import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
    persist(
        (set, get) => ({
            // Theme
            theme: 'light',
            toggleTheme: () => set((state) => {
                const newTheme = state.theme === 'dark' ? 'light' : 'dark';
                // Save to localStorage for persistence
                localStorage.setItem('shopping-app-theme', newTheme);
                return { theme: newTheme };
            }),

            // Products
            products: [],
            allProducts: [],
            loading: false,
            error: null,
            page: 1,
            hasMore: true,

            setProducts: (products) => set({ products }),
            setAllProducts: (products) => set({ allProducts: products }),
            setLoading: (loading) => set({ loading }),
            setError: (error) => set({ error }),
            incrementPage: () => set((state) => ({ page: state.page + 1 })),
            setHasMore: (hasMore) => set({ hasMore }),
            resetPagination: () => set({ page: 1, hasMore: true }),

            // Filters
            searchQuery: '',
            selectedCategory: 'all',
            sortBy: 'default',

            setSearchQuery: (query) => {
                set({ searchQuery: query });
                get().applyFilters();
            },
            setSelectedCategory: (category) => {
                set({ selectedCategory: category });
                get().applyFilters();
            },
            setSortBy: (sortBy) => {
                set({ sortBy });
                get().applyFilters();
            },

            applyFilters: () => {
                const { allProducts, searchQuery, selectedCategory, sortBy } = get();
                let filtered = [...allProducts];

                // Search filter
                if (searchQuery) {
                    filtered = filtered.filter((product) =>
                        product.title?.toLowerCase().includes(searchQuery.toLowerCase())
                    );
                }

                // Category filter
                if (selectedCategory !== 'all') {
                    filtered = filtered.filter((product) => product.category === selectedCategory);
                }

                // Sort
                if (sortBy === 'price-low') {
                    filtered.sort((a, b) => a.price - b.price);
                } else if (sortBy === 'price-high') {
                    filtered.sort((a, b) => b.price - a.price);
                } else if (sortBy === 'rating') {
                    filtered.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
                }

                set({ products: filtered });
            },

            // Cart
            cart: [],
            cartOpen: false,

            addToCart: (product) => {
                const { cart } = get();
                const existingItem = cart.find((item) => item.id === product.id);

                if (existingItem) {
                    set({
                        cart: cart.map((item) =>
                            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                        ),
                    });
                } else {
                    set({ cart: [...cart, { ...product, quantity: 1 }] });
                }
            },

            removeFromCart: (productId) => {
                set((state) => ({
                    cart: state.cart.filter((item) => item.id !== productId),
                }));
            },

            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    get().removeFromCart(productId);
                    return;
                }
                set((state) => ({
                    cart: state.cart.map((item) =>
                        item.id === productId ? { ...item, quantity } : item
                    ),
                }));
            },

            toggleCart: () => set((state) => ({ cartOpen: !state.cartOpen })),
            closeCart: () => set({ cartOpen: false }),

            getCartTotal: () => {
                const { cart } = get();
                return cart.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            getCartItemsCount: () => {
                const { cart } = get();
                return cart.reduce((count, item) => count + item.quantity, 0);
            },
        }),
        {
            name: 'shopping-app-storage',
            partialize: (state) => ({
                theme: state.theme,
                cart: state.cart,
            }),
        }
    )
);

export default useStore;
