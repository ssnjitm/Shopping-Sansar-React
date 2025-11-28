const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16">
            <div className="relative w-20 h-20">
                {/* Outer ring */}
                <div className="absolute inset-0 border-4 rounded-full animate-spin"
                    style={{
                        borderColor: 'var(--border-light)',
                        borderTopColor: 'var(--accent)',
                        borderRightColor: 'var(--accent-secondary)'
                    }}>
                </div>

                {/* Inner icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-8 h-8 animate-pulse" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                </div>
            </div>

            <p className="mt-6 text-base font-semibold gradient-text animate-pulse">
                Loading amazing products...
            </p>
        </div>
    );
};

export default LoadingSpinner;
