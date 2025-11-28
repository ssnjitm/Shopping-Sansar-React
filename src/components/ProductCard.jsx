import { useState } from 'react';
import useStore from '../store/store';

const ProductCard = ({ product }) => {
    const { addToCart } = useStore();
    const [isAdding, setIsAdding] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        addToCart(product);
        setTimeout(() => setIsAdding(false), 1000);
    };

    return (
        <div
            className="group relative rounded-2xl overflow-hidden transition-all duration-500 animate-fadeIn"
            style={{
                backgroundColor: 'var(--bg-card)',
                border: '2px solid var(--border-color)',
                boxShadow: isHovered ? '0 25px 50px -12px rgba(102, 126, 234, 0.25)' : 'var(--shadow-md)',
                transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Gradient Border Effect */}
            {isHovered && (
                <div className="absolute inset-0 rounded-2xl opacity-50 blur-xl transition-opacity duration-500 pointer-events-none"
                    style={{ background: 'var(--bg-gradient)' }}></div>
            )}

            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: 'var(--bg-secondary)' }}>
                {/* Loading Skeleton */}
                {!imageLoaded && (
                    <div className="absolute inset-0 animate-shimmer"></div>
                )}

                <img
                    src={product.image}
                    alt={product.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        } ${isHovered ? 'scale-110' : 'scale-100'}`}
                    loading="lazy"
                    onLoad={() => setImageLoaded(true)}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400/667eea/ffffff?text=No+Image';
                        setImageLoaded(true);
                    }}
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'
                    }`}></div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
                    {/* Category Badge */}
                    {product.category && (
                        <div className="px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide backdrop-blur-xl animate-slideDown shadow-lg"
                            style={{
                                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)',
                                color: 'white',
                                border: '1px solid rgba(255, 255, 255, 0.2)'
                            }}>
                            {product.category}
                        </div>
                    )}

                    {/* Rating Badge */}
                    {product.rating?.rate && (
                        <div className="px-3 py-1.5 rounded-xl backdrop-blur-xl flex items-center gap-1.5 shadow-lg animate-slideDown"
                            style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                border: '1px solid rgba(0, 0, 0, 0.1)'
                            }}>
                            <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="text-sm font-bold text-gray-900">
                                {product.rating.rate.toFixed(1)}
                            </span>
                        </div>
                    )}
                </div>

                {/* Stock Badge */}
                {product.rating?.count > 0 && (
                    <div className={`absolute bottom-3 left-3 px-3 py-1.5 rounded-xl text-xs font-semibold backdrop-blur-xl transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                        style={{
                            backgroundColor: product.rating.count > 10 ? 'rgba(72, 187, 120, 0.95)' : 'rgba(237, 137, 54, 0.95)',
                            color: 'white',
                            border: '1px solid rgba(255, 255, 255, 0.2)'
                        }}>
                        {product.rating.count > 10 ? '✓ In Stock' : `⚡ Only ${product.rating.count} left`}
                    </div>
                )}

                {/* Quick View Button */}
                <div className={`absolute bottom-3 right-3 transition-all duration-500 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}>
                    <button
                        className={`w-full py-3 px-6 font-medium rounded-xl transition-all duration-300 transform ${isAdding ? 'scale-95' : 'group-hover:scale-105'} bg-purple-600 hover:bg-purple-700 text-white`}
                        style={{
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                        }}>
                        <svg className="w-5 h-5 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
                {/* Title */}
                <h3
                    className="font-bold text-base line-clamp-2 min-h-[3rem] leading-snug transition-colors duration-300"
                    style={{ color: isHovered ? 'var(--accent)' : 'var(--text-primary)' }}
                    title={product.title}
                >
                    {product.title}
                </h3>

                {/* Price Section */}
                <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-black gradient-text">
                            NPR {product.price?.toLocaleString('en-NP')}
                        </span>
                    </div>

                    {/* Additional Info */}
                    <div className="flex items-center gap-3 text-xs">
                        {product.rating?.count > 0 && (
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg"
                                style={{ backgroundColor: 'var(--bg-secondary)' }}>
                                <svg className="w-3 h-3" style={{ color: 'var(--accent)' }} fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                                </svg>
                                <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                                    {product.rating.count} units
                                </span>
                            </div>
                        )}
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg"
                            style={{ backgroundColor: 'var(--bg-secondary)' }}>
                            <svg className="w-3 h-3" style={{ color: 'var(--success)' }} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="font-semibold" style={{ color: 'var(--success)' }}>
                                Free Delivery
                            </span>
                        </div>
                    </div>
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={handleAddToCart}
                    disabled={isAdding}
                    className={`w-full py-3.5 rounded-xl font-bold text-base transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg ${
                        isAdding ? 'bg-green-600 text-white' : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                    style={{
                        boxShadow: isHovered ? '0 10px 30px -5px rgba(102, 126, 234, 0.5)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                    }}
                >
                    {isAdding ? (
                        <>
                            <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Added to Cart!
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Add to Cart
                        </>
                    )}
                </button>
            </div>

            {/* Wishlist Button */}
            <button
                className="absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-xl hover:scale-110 transition-all duration-200 z-20 shadow-lg"
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(0, 0, 0, 0.1)'
                }}
            >
                <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>
        </div>
    );
};

export default ProductCard;
