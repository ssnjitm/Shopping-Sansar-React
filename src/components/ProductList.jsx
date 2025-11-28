import { useEffect, useRef, useCallback } from 'react';
import useStore from '../store/store';
import ProductCard from './ProductCard';
import LoadingSpinner from './LoadingSpinner';

const ProductList = () => {
    const { products, loading, hasMore, page, incrementPage } = useStore();
    const observerTarget = useRef(null);

    // Infinite scroll observer
    const handleObserver = useCallback((entries) => {
        const [target] = entries;
        if (target.isIntersecting && hasMore && !loading) {
            incrementPage();
        }
    }, [hasMore, loading, incrementPage]);

    useEffect(() => {
        const element = observerTarget.current;
        const option = { threshold: 0.5 };
        const observer = new IntersectionObserver(handleObserver, option);

        if (element) observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, [handleObserver]);

    if (loading && products.length === 0) {
        return <LoadingSpinner />;
    }

    if (!loading && products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <svg className="w-24 h-24 mb-4" style={{ color: 'var(--text-secondary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                    No products found
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                    Try adjusting your search or filters
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Infinite Scroll Trigger */}
            <div ref={observerTarget} className="h-20 flex items-center justify-center">
                {loading && <LoadingSpinner />}
                {!hasMore && products.length > 0 && (
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                        You've reached the end! 🎉
                    </p>
                )}
            </div>
        </div>
    );
};

export default ProductList;
