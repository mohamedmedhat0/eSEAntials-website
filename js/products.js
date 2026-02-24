// Product Data for eSEAntials

const products = [
    {
        id: 'floating-tray-001',
        name: 'Ultimate Floating Tray',
        description: 'The perfect beach companion! Keep your phone, wallet, drinks, and speaker safe while you relax in the water.',
        price: 49.99,
        currency: 'USD',
        features: [
            'Waterproof phone holder',
            'Secure wallet compartment',
            'Built-in speaker space',
            '2 cup holders',
            'Durable floating design'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/00A8CC/FFFFFF?text=Floating+Tray',
            'https://via.placeholder.com/400x300/FFB84D/FFFFFF?text=Floating+Tray+2'
        ],
        category: 'floating-tray',
        stockQuantity: 25,
        isActive: true,
        isFeatured: true
    },
    {
        id: 'summer-bag-001',
        name: 'Beach Essentials Tote',
        description: 'Spacious and stylish tote bag perfect for carrying all your beach essentials.',
        price: 34.99,
        currency: 'USD',
        features: [
            'Water-resistant material',
            'Multiple compartments',
            'Comfortable shoulder straps',
            'Easy to clean'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/FF6B9D/FFFFFF?text=Beach+Tote'
        ],
        category: 'summer-bag',
        stockQuantity: 15,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'summer-bag-002',
        name: 'Waterproof Beach Backpack',
        description: 'Keep your belongings dry with this fully waterproof beach backpack.',
        price: 44.99,
        currency: 'USD',
        features: [
            '100% waterproof',
            'Padded laptop compartment',
            'Adjustable straps',
            'Multiple pockets'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/00A8CC/FFFFFF?text=Beach+Backpack'
        ],
        category: 'summer-bag',
        stockQuantity: 20,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'accessories-001',
        name: 'Waterproof Phone Pouch',
        description: 'Protect your phone from water and sand with this universal waterproof pouch.',
        price: 12.99,
        currency: 'USD',
        features: [
            'Universal fit',
            'Touch-screen compatible',
            'Floating design',
            'Lanyard included'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/FFB84D/FFFFFF?text=Phone+Pouch'
        ],
        category: 'accessories',
        stockQuantity: 50,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'accessories-002',
        name: 'Beach Towel Clips Set',
        description: 'Keep your towel secure on windy beach days with these colorful clips.',
        price: 9.99,
        currency: 'USD',
        features: [
            'Set of 4 clips',
            'Bright summer colors',
            'Strong grip',
            'Rust-resistant'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/FF6B9D/FFFFFF?text=Towel+Clips'
        ],
        category: 'accessories',
        stockQuantity: 8,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'floating-tray-002',
        name: 'Compact Floating Tray',
        description: 'A smaller version of our popular floating tray, perfect for solo beach trips.',
        price: 29.99,
        currency: 'USD',
        features: [
            'Phone holder',
            '1 cup holder',
            'Lightweight design',
            'Easy to carry'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/00A8CC/FFFFFF?text=Compact+Tray'
        ],
        category: 'floating-tray',
        stockQuantity: 0,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'summer-bag-003',
        name: 'Mesh Beach Bag',
        description: 'Lightweight mesh bag that lets sand fall through while keeping your items secure.',
        price: 19.99,
        currency: 'USD',
        features: [
            'Sand-proof mesh design',
            'Quick-dry material',
            'Large capacity',
            'Foldable'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/FFB84D/FFFFFF?text=Mesh+Bag'
        ],
        category: 'summer-bag',
        stockQuantity: 30,
        isActive: true,
        isFeatured: false
    },
    {
        id: 'accessories-003',
        name: 'Insulated Drink Cooler',
        description: 'Keep your drinks cold for hours with this portable insulated cooler.',
        price: 24.99,
        currency: 'USD',
        features: [
            'Holds 6 cans',
            'Insulated interior',
            'Shoulder strap',
            'Leak-proof'
        ],
        imageUrls: [
            'https://via.placeholder.com/400x300/FF6B9D/FFFFFF?text=Drink+Cooler'
        ],
        category: 'accessories',
        stockQuantity: 18,
        isActive: true,
        isFeatured: false
    }
];

// Helper function to get product by ID
function getProductById(productId) {
    return products.find(product => product.id === productId);
}

// Helper function to get all active products
function getActiveProducts() {
    return products.filter(product => product.isActive);
}

// Helper function to get featured product
function getFeaturedProduct() {
    return products.find(product => product.isFeatured && product.isActive);
}

// Helper function to get products by category
function getProductsByCategory(category) {
    if (category === 'all') {
        return getActiveProducts();
    }
    return products.filter(product => product.category === category && product.isActive);
}

// Helper function to get stock status
function getStockStatus(stockQuantity) {
    if (stockQuantity === 0) return 'out-of-stock';
    if (stockQuantity <= 5) return 'low-stock';
    return 'in-stock';
}

// Helper function to get stock status text
function getStockStatusText(stockQuantity) {
    if (stockQuantity === 0) return 'Out of Stock';
    if (stockQuantity <= 5) return 'Low Stock';
    return 'In Stock';
}

// Helper function to check if product is in stock
function isInStock(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return false;
    return product.stockQuantity >= quantity;
}

// Helper function to format price
function formatPrice(price, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(price);
}
