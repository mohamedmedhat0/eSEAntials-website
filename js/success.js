// Order Success Page

// Display order confirmation details
function displayOrderConfirmation() {
    const orderData = localStorage.getItem('eseantials_last_order');
    
    if (!orderData) {
        // No order found, redirect to home
        window.location.href = 'index.html';
        return;
    }

    try {
        const order = JSON.parse(orderData);
        
        // Display order number
        const orderNumberElement = document.getElementById('order-number');
        if (orderNumberElement) {
            orderNumberElement.textContent = order.orderNumber;
        }

        // Display estimated delivery
        const estimatedDeliveryElement = document.getElementById('estimated-delivery');
        if (estimatedDeliveryElement) {
            estimatedDeliveryElement.textContent = order.estimatedDelivery;
        }

        // Display order items
        const orderItemsElement = document.getElementById('order-items');
        if (orderItemsElement) {
            const itemsHTML = order.items.map(item => `
                <div class="checkout-item">
                    <div>
                        <strong>${item.name}</strong>
                        <br>
                        <small>Quantity: ${item.quantity}</small>
                    </div>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            `).join('');
            orderItemsElement.innerHTML = itemsHTML;
        }

        // Display order total
        const orderTotalElement = document.getElementById('order-total');
        if (orderTotalElement) {
            orderTotalElement.textContent = formatPrice(order.total);
        }

        // Display shipping address
        const shippingAddressElement = document.getElementById('shipping-address');
        if (shippingAddressElement && order.shippingInfo) {
            shippingAddressElement.innerHTML = `
                <p><strong>${order.shippingInfo.fullName}</strong></p>
                <p>${order.shippingInfo.address}</p>
                <p>${order.shippingInfo.city}, ${order.shippingInfo.postalCode}</p>
                <p>${order.shippingInfo.country}</p>
                <p>Email: ${order.shippingInfo.email}</p>
                <p>Phone: ${order.shippingInfo.phone}</p>
            `;
        }

        // Send confirmation email (simulated)
        sendOrderConfirmationEmail(order);

    } catch (e) {
        console.error('Error displaying order confirmation:', e);
        window.location.href = 'index.html';
    }
}

// Simulate sending order confirmation email
function sendOrderConfirmationEmail(order) {
    // In a real implementation, this would call an email service API
    // For now, we'll just log it
    console.log('Order confirmation email would be sent to:', order.shippingInfo.email);
    console.log('Order details:', order);
    
    // You could integrate with EmailJS here:
    // emailjs.send('service_id', 'template_id', {
    //     to_email: order.shippingInfo.email,
    //     order_number: order.orderNumber,
    //     order_total: formatPrice(order.total),
    //     estimated_delivery: order.estimatedDelivery
    // });
}

// Initialize success page
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.success-section')) {
        displayOrderConfirmation();
    }
});
