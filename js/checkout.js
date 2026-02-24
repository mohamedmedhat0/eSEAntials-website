// Checkout Page Functionality

// Display cart summary on checkout page
function displayCheckoutSummary() {
    const cartItemsContainer = document.getElementById('checkout-cart-items');
    const totalElement = document.getElementById('checkout-total');
    
    if (!cartItemsContainer || !totalElement) return;

    const cartItems = getCartItems();
    const total = calculateTotal();

    if (cartItems.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    const itemsHTML = cartItems.map(item => `
        <div class="checkout-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join('');

    cartItemsContainer.innerHTML = itemsHTML;
    totalElement.textContent = formatPrice(total);
}

// Validate email format
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate phone format (basic validation)
function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

// Sanitize input to prevent XSS
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

// Validate checkout form
function validateCheckoutForm(formData) {
    const errors = [];

    if (!formData.fullName || formData.fullName.trim().length < 2) {
        errors.push('Please enter a valid full name');
    }

    if (!isValidEmail(formData.email)) {
        errors.push('Please enter a valid email address');
    }

    if (!isValidPhone(formData.phone)) {
        errors.push('Please enter a valid phone number');
    }

    if (!formData.address || formData.address.trim().length < 5) {
        errors.push('Please enter a valid address');
    }

    if (!formData.city || formData.city.trim().length < 2) {
        errors.push('Please enter a valid city');
    }

    if (!formData.postalCode || formData.postalCode.trim().length < 3) {
        errors.push('Please enter a valid postal code');
    }

    if (!formData.country || formData.country.trim().length < 2) {
        errors.push('Please enter a valid country');
    }

    return errors;
}

// Handle checkout form submission
function handleCheckoutSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const formData = {
        fullName: sanitizeInput(form.fullName.value),
        email: sanitizeInput(form.email.value),
        phone: sanitizeInput(form.phone.value),
        address: sanitizeInput(form.address.value),
        city: sanitizeInput(form.city.value),
        postalCode: sanitizeInput(form.postalCode.value),
        country: sanitizeInput(form.country.value)
    };

    // Validate form
    const errors = validateCheckoutForm(formData);
    const errorElement = document.getElementById('form-error');

    if (errors.length > 0) {
        errorElement.textContent = errors.join('. ');
        errorElement.classList.add('show');
        return;
    }

    errorElement.classList.remove('show');

    // Save shipping info to localStorage for order confirmation
    localStorage.setItem('eseantials_shipping', JSON.stringify(formData));

    // In a real implementation, this would redirect to Stripe Checkout
    // For this demo, we'll simulate a successful payment and redirect to success page
    processCheckout(formData);
}

// Process checkout (simulated for demo)
function processCheckout(shippingInfo) {
    const cartItems = getCartItems();
    const total = calculateTotal();

    // Generate order number
    const orderNumber = generateOrderNumber();

    // Create order data
    const orderData = {
        orderNumber: orderNumber,
        items: cartItems,
        shippingInfo: shippingInfo,
        total: total,
        timestamp: new Date().toISOString(),
        estimatedDelivery: getEstimatedDelivery()
    };

    // Save order to localStorage
    localStorage.setItem('eseantials_last_order', JSON.stringify(orderData));

    // Clear cart
    clearCart();

    // Redirect to success page
    window.location.href = 'success.html';
}

// Generate unique order number
function generateOrderNumber() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ESE-${timestamp}-${random}`;
}

// Calculate estimated delivery date (7-10 business days)
function getEstimatedDelivery() {
    const today = new Date();
    const deliveryDays = 7 + Math.floor(Math.random() * 4); // 7-10 days
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + deliveryDays);
    
    return deliveryDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Initialize checkout page
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('checkout-form')) {
        displayCheckoutSummary();

        const form = document.getElementById('checkout-form');
        if (form) {
            form.addEventListener('submit', handleCheckoutSubmit);
        }
    }
});
