// Shopping Cart Management

// Initialize cart from localStorage or create empty cart
let cart = [];

// Load cart from localStorage on page load
function loadCart() {
    const savedCart = localStorage.getItem('eseantials_cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            console.error('Error loading cart:', e);
            cart = [];
        }
    }
    updateCartBadge();
    return cart;
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('eseantials_cart', JSON.stringify(cart));
        updateCartBadge();
    } catch (e) {
        console.error('Error saving cart:', e);
    }
}

// Add item to cart
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    
    if (!product) {
        console.error('Product not found:', productId);
        return false;
    }

    // Check stock availability
    if (!isInStock(productId, quantity)) {
        console.error('Product out of stock:', productId);
        return false;
    }

    // Check if product already in cart
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        // Check if adding quantity would exceed stock
        const newQuantity = existingItem.quantity + quantity;
        if (!isInStock(productId, newQuantity)) {
            console.error('Not enough stock available');
            return false;
        }
        existingItem.quantity = newQuantity;
    } else {
        // Add new item to cart
        cart.push({
            productId: productId,
            name: product.name,
            price: product.price,
            quantity: quantity,
            imageUrl: product.imageUrls[0]
        });
    }

    saveCart();
    return true;
}

// Update quantity of item in cart
function updateQuantity(productId, quantity) {
    if (quantity < 1) {
        return removeFromCart(productId);
    }

    // Check stock availability
    if (!isInStock(productId, quantity)) {
        console.error('Not enough stock available');
        return false;
    }

    const item = cart.find(item => item.productId === productId);
    
    if (item) {
        item.quantity = quantity;
        saveCart();
        return true;
    }
    
    return false;
}

// Remove item from cart
function removeFromCart(productId) {
    const initialLength = cart.length;
    cart = cart.filter(item => item.productId !== productId);
    
    if (cart.length !== initialLength) {
        saveCart();
        return true;
    }
    
    return false;
}

// Clear entire cart
function clearCart() {
    cart = [];
    saveCart();
}

// Calculate cart total
function calculateTotal() {
    return cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
}

// Get cart item count
function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Get cart items
function getCartItems() {
    return cart;
}

// Update cart badge in header
function updateCartBadge() {
    const cartBadges = document.querySelectorAll('#cart-count');
    const itemCount = getCartItemCount();
    
    cartBadges.forEach(badge => {
        badge.textContent = itemCount;
        badge.style.display = itemCount > 0 ? 'inline' : 'inline';
    });
}

// Check if cart is empty
function isCartEmpty() {
    return cart.length === 0;
}

// Get cart summary for display
function getCartSummary() {
    return {
        items: cart,
        itemCount: getCartItemCount(),
        total: calculateTotal()
    };
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
});
