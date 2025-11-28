import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import useStore from './store/store';
import { fetchProducts } from './services/api';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Categories from './pages/Categories';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  const {
    theme,
    toggleTheme,
    allProducts,
    setAllProducts,
    setProducts,
    setLoading,
    setError,
    page,
    applyFilters,
    setHasMore,
    sortBy,
    setSortBy
  } = useStore();

  // Apply theme class to root element and set initial theme
  useEffect(() => {
    const root = window.document.documentElement;
    const savedTheme = localStorage.getItem('shopping-app-theme') || 'light';
    
    // Update state if needed
    if (savedTheme !== theme) {
      toggleTheme();
    }

    // Apply theme classes
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Fetch products on mount and when page changes
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const result = await fetchProducts(page, 12);

        if (result.success && result.data) {
          const newProducts = result.data;

          if (page === 1) {
            setAllProducts(newProducts);
            setProducts(newProducts);
          } else {
            const updated = [...allProducts, ...newProducts];
            setAllProducts(updated);
          }

          setHasMore(result.hasMore);
        }
      } catch (err) {
        setError(err.message);
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [page]);

  // Apply filters when allProducts changes
  useEffect(() => {
    if (allProducts.length > 0) {
      applyFilters();
    }
  }, [allProducts]);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(allProducts.map(p => p.category).filter(Boolean));
    return Array.from(cats);
  }, [allProducts]);

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Add dark mode class to body
  useEffect(() => {
    const body = document.body;
    body.classList.add('bg-white', 'dark:bg-gray-900', 'min-h-screen');
    return () => {
      body.classList.remove('bg-white', 'dark:bg-gray-900', 'min-h-screen');
    };
  }, []);

  return (
    <div className={`min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200`}>
    <Router>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <Header />
        <Cart />

        <Routes>
          <Route path="/" element={
            <>
              {/* Hero Section */}
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 to-indigo-700">
                {/* Decorative elements */}
                <div className="absolute inset-0 opacity-5">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '40px 40px'
                  }}></div>
                </div>
                
                {/* Animated circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
                  <div className="text-center space-y-6">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                      <span className="text-sm font-medium text-white/90">🎉 New Collection Just Dropped</span>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
                      Discover Amazing Products
                      <span className="block bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent mt-2">
                        At Unbeatable Prices
                      </span>
                    </h1>
                    
                    <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto font-medium leading-relaxed">
                      Shop from thousands of premium products with the best prices in Nepal. Fast delivery, easy returns, and 24/7 customer support.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                      <Link to="/shop" className="px-8 py-4 bg-white text-purple-700 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl text-center">
                        Shop Now
                      </Link>
                      <Link to="/categories" className="px-8 py-4 border-2 border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 text-center">
                        Browse Categories
                      </Link>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto pt-16">
                      <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300">
                        <div className="text-3xl sm:text-4xl font-black text-white mb-2">
                          {allProducts.length}+
                        </div>
                        <div className="text-sm uppercase tracking-wider text-white/80 font-medium">
                          Quality Products
                        </div>
                      </div>
                      <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300">
                        <div className="text-3xl sm:text-4xl font-black text-white mb-2">
                          {categories.length}+
                        </div>
                        <div className="text-sm uppercase tracking-wider text-white/80 font-medium">
                          Categories
                        </div>
                      </div>
                      <div className="col-span-2 md:col-span-1 bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-all duration-300">
                        <div className="text-3xl sm:text-4xl font-black text-white mb-2">
                          100%
                        </div>
                        <div className="text-sm uppercase tracking-wider text-white/80 font-medium">
                          Authentic Products
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                  <a href="#products" className="animate-bounce flex flex-col items-center">
                    <span className="text-sm text-white/80 mb-2">Scroll to explore</span>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </a>
                </div>
              </div>

              <main id="products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                {/* Search Section */}
                <div className="mb-8 sm:mb-12 animate-fadeIn">
                  <SearchBar />
                </div>

                {/* Filters Section */}
                <div className="mb-8 sm:mb-12 animate-fadeIn">
                  <FilterBar categories={categories} />
                </div>

                {/* Products Section */}
                <div className="mb-16">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600 dark:text-gray-300">Sort by:</span>
                      <select 
                        className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block w-40 p-2"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                      >
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="name-asc">Name: A to Z</option>
                        <option value="name-desc">Name: Z to A</option>
                      </select>
                    </div>
                  </div>

                  <ProductList />
                </div>

                {/* Categories Section */}
                <div className="mb-16">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Shop by Category</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {categories.map((category) => (
                      <Link
                        key={category}
                        to={`/shop?category=${encodeURIComponent(category)}`}
                        className="group relative overflow-hidden rounded-lg bg-white dark:bg-gray-800 p-4 text-center shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/30 transition-colors duration-200">
                          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                          </svg>
                        </div>
                        <h3 className="mt-3 text-sm font-medium text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                          {category}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Testimonials Section */}
                <div className="mb-16 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8 sm:p-12">
                  <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">What Our Customers Say</h2>
                    <div className="space-y-8">
                      {[
                        {
                          name: 'Ramesh Shrestha',
                          role: 'Regular Customer',
                          content: 'The quality of products at Shopping Sansaar is unmatched. I\'ve been shopping here for over a year and have never been disappointed.',
                          rating: 5
                        },
                        {
                          name: 'Sita Gurung',
                          role: 'First-time Buyer',
                          content: 'Amazing customer service! My order arrived earlier than expected and the product quality exceeded my expectations.',
                          rating: 5
                        },
                        {
                          name: 'Amit Thapa',
                          role: 'Loyal Customer',
                          content: 'The best online shopping experience in Nepal. Fast delivery, great prices, and excellent products.',
                          rating: 5
                        }
                      ].map((testimonial, index) => (
                        <div key={index} className="bg-white dark:bg-gray-700/50 p-6 rounded-xl shadow-sm">
                          <div className="flex items-center justify-center mb-4">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 italic mb-4">"{testimonial.content}"</p>
                          <div className="font-medium">
                            <p className="text-gray-900 dark:text-white">{testimonial.name}</p>
                            <p className="text-purple-600 dark:text-purple-400 text-sm">{testimonial.role}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Newsletter Section */}
                <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 sm:p-12 text-center text-white">
                  <div className="max-w-2xl mx-auto">
                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
                    <p className="text-purple-100 mb-8">Get the latest updates on new products and upcoming sales</p>
                    <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-grow px-5 py-3 rounded-lg border-0 focus:ring-2 focus:ring-purple-300 text-gray-900"
                        required
                      />
                      <button
                        type="submit"
                        className="px-6 py-3 bg-white text-purple-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
                      >
                        Subscribe
                      </button>
                    </form>
                  </div>
                </div>
              </main>
            </>
          } />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  </div>
);
}

export default App;
