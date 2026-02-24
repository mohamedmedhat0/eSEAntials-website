// Cart Page Display and Interaction

// Render cart items on cart page
function renderCartPage() {
    const cartContainer = document.getElementById('cart-container');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartContainer) return;

    const cartItems = getCartItems();

    if (cartItems.length === 0) {
        cartContainer.style.display = 'none';
        if (emptyCart) {
            emptyCart.style.display = 'block';
        }
        return;
    }

    if (emptyCart) {
        emptyCart.style.display = 'none';
    }
    cartContainer.style.display = 'block';

    const cartItemsHTML = cartItems.map(item => `
        <div class="cart-item" data-product-id="${item.productId}">
            <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">${formatPrice(item.price)}</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decrementQuantity('${item.productId}')">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="incrementQuantity('${item.productId}')">+</button>
                </div>
                <button class="remove-btn" onclick="handleRemoveItem('${item.productId}')">Remove</button>
            </div>
        </div>
    `).join('');

    const total = calculateTotal();

    cartContainer.innerHTML = `
        ${cartItemsHTML}
        <div class="cart-summary">
            <div class="cart-total">
                <span>Total:</span>
                <span>${formatPrice(total)}</span>
            </div>
            <div class="cart-actions">
                <a href="products.html" class="btn btn-secondary">Continue Shopping</a>
                <a href="checkout.html" class="btn btn-primary">Proceed to Checkout</a>
            </div>
        </div>
    `;
}

// Increment item quantity
function incrementQuantity(productId) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;

    const newQuantity = item.quantity + 1;
    
    if (!isInStock(productId, newQuantity)) {
        showNotification('Not enough stock available', 'error');
        return;
    }

    updateQuantity(productId, newQuantity);
    renderCartPage();
}

// Decrement item quantity
function decrementQuantity(productId) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;

    const newQuantity = item.quantity - 1;
    
    if (newQuantity < 1) {
        handleRemoveItem(productId);
        return;
    }

    updateQuantity(productId, newQuantity);
    renderCartPage();
}

// Handle remove item with confirmation
function handleRemoveItem(productId) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;

    if (confirm(`Remove ${item.name} from cart?`)) {
        removeFromCart(productId);
        renderCartPage();
        showNotification('Item removed from cart', 'success');
    }
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the cart page
    if (document.getElementById('cart-container')) {
        renderCartPage();
    }
});
