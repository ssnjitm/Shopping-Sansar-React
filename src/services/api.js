const API_BASE_URL = 'https://api.freeapi.app/api/v1/public/randomproducts';

// USD to NPR conversion rate (approximate)
const USD_TO_NPR = 132;

export const fetchProducts = async (page = 1, limit = 12) => {
    try {
        const response = await fetch(`${API_BASE_URL}?page=${page}&limit=${limit}&inc=title,price,thumbnail,images,category,rating,stock`);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Transform the data to match our needs
        if (data.success && data.data && data.data.data) {
            const products = data.data.data.map(product => ({
                id: product.id,
                title: product.title,
                price: Math.round(product.price * USD_TO_NPR), // Convert to NPR
                image: product.thumbnail || product.images?.[0] || 'https://via.placeholder.com/300',
                category: product.category,
                rating: {
                    rate: product.rating || 4.0,
                    count: product.stock || 0
                }
            }));

            return {
                success: true,
                data: products,
                hasMore: data.data.data.length === limit
            };
        }

        return { success: false, data: [], hasMore: false };
    } catch (error) {
        console.error('Error fetching products:', error);
        throw error;
    }
};
