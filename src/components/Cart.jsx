import useStore from '../store/store';

const Cart = () => {
    const { cart, cartOpen, closeCart, removeFromCart, updateQuantity, getCartTotal } = useStore();

    if (!cartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity animate-fadeIn"
                onClick={closeCart}
            />

            {/* Cart Sidebar */}
            <div
                className="fixed top-0 right-0 h-full w-full sm:w-[480px] z-50 animate-slideIn flex flex-col bg-white dark:bg-gray-900"
                style={{
                    boxShadow: '0 0 25px rgba(0,0,0,0.1)'
                }}
            >
                {/* Header */}
                <div className="p-6 border-b-2 border-gray-200 dark:border-gray-700 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-gray-800 dark:to-gray-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                Shopping Cart
                            </h2>
                            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                                {cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart
                            </p>
                        </div>
                        <button
                            onClick={closeCart}
                            className="p-3 rounded-xl hover:scale-110 transition-all duration-200"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                border: '2px solid var(--border-color)',
                                color: 'var(--text-primary)'
                            }}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6">
                    {cart.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full animate-fadeIn">
                            <div className="w-32 h-32 rounded-full flex items-center justify-center mb-6"
                                style={{ background: 'var(--bg-gradient-light)' }}>
                                <svg className="w-16 h-16" style={{ color: 'var(--accent)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                                Your cart is empty
                            </h3>
                            <p className="text-center" style={{ color: 'var(--text-secondary)' }}>
                                Add some products to get started!
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cart.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="flex gap-4 p-4 rounded-2xl border-2 animate-fadeIn hover:scale-[1.02] transition-all duration-300"
                                    style={{
                                        backgroundColor: 'var(--bg-card)',
                                        borderColor: 'var(--border-color)',
                                        boxShadow: 'var(--shadow-sm)',
                                        animationDelay: `${index * 0.1}s`
                                    }}
                                >
                                    {/* Image */}
                                    <div className="relative">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-24 h-24 object-cover rounded-xl"
                                            style={{ backgroundColor: 'var(--bg-secondary)' }}
                                        />
                                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                                            style={{ background: 'var(--bg-gradient)' }}>
                                            {item.quantity}
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <h3
                                            className="font-semibold text-sm line-clamp-2 mb-2"
                                            style={{ color: 'var(--text-primary)' }}
                                        >
                                            {item.title}
                                        </h3>

                                        <div className="flex items-center gap-2 mb-3">
                                            <p className="text-xl font-bold gradient-text">
                                                NPR {(item.price * item.quantity).toLocaleString('en-NP')}
                                            </p>
                                            <span className="text-xs px-2 py-1 rounded-lg" style={{
                                                backgroundColor: 'var(--bg-gradient-light)',
                                                color: 'var(--accent)'
                                            }}>
                                                NPR {item.price.toLocaleString('en-NP')} each
                                            </span>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center gap-3">
                                            <div className="flex items-center gap-2 p-1 rounded-xl" style={{
                                                backgroundColor: 'var(--bg-secondary)',
                                                border: '2px solid var(--border-color)'
                                            }}>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-200"
                                                    style={{
                                                        backgroundColor: 'var(--bg-card)',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="w-10 text-center font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-200"
                                                    style={{
                                                        backgroundColor: 'var(--bg-card)',
                                                        color: 'var(--text-primary)'
                                                    }}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                                                    </svg>
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="ml-auto p-2 rounded-lg hover:scale-110 transition-all duration-200"
                                                style={{
                                                    backgroundColor: 'var(--bg-secondary)',
                                                    color: 'var(--error)'
                                                }}
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-6 border-t-2 space-y-4" style={{
                        borderColor: 'var(--border-color)',
                        background: 'var(--bg-gradient-light)'
                    }}>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <span>Subtotal</span>
                                <span className="font-semibold">NPR {getCartTotal().toLocaleString('en-NP')}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm" style={{ color: 'var(--text-secondary)' }}>
                                <span>Delivery</span>
                                <span className="font-semibold" style={{ color: 'var(--success)' }}>FREE</span>
                            </div>
                        </div>

                        <div className="h-px" style={{ backgroundColor: 'var(--border-color)' }}></div>

                        <div className="flex items-center justify-between">
                            <span className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                                Total
                            </span>
                            <span className="text-3xl font-bold gradient-text">
                                NPR {getCartTotal().toLocaleString('en-NP')}
                            </span>
                        </div>

                        <button 
                            className="w-full py-4 rounded-xl font-bold text-lg text-white transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-600"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default Cart;
