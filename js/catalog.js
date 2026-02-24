// Catalog and Product Display Functions

// Render a single product card
function renderProductCard(product) {
    const stockStatus = getStockStatus(product.stockQuantity);
    const stockText = getStockStatusText(product.stockQuantity);
    const isOutOfStock = product.stockQuantity === 0;

    const featuresHTML = product.features
        .slice(0, 3)
        .map(feature => `<li>${feature}</li>`)
        .join('');

    return `
        <div class="product-card" data-product-id="${product.id}">
            <img 
                src="${product.imageUrls[0]}" 
                alt="${product.name}" 
                class="product-image"
                loading="lazy"
                onclick="openImageModal('${product.imageUrls[0]}', '${product.name}')"
            >
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <ul class="product-features">
                    ${featuresHTML}
                </ul>
                <div class="product-price">${formatPrice(product.price, product.currency)}</div>
                <span class="stock-badge ${stockStatus}">${stockText}</span>
                <button 
                    class="btn btn-primary btn-block add-to-cart-btn" 
                    data-product-id="${product.id}"
                    ${isOutOfStock ? 'disabled' : ''}
                    onclick="handleAddToCart('${product.id}')"
                >
                    ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;
}

// Render featured product (larger display)
function renderFeaturedProduct(product) {
    if (!product) return '';

    const stockStatus = getStockStatus(product.stockQuantity);
    const stockText = getStockStatusText(product.stockQuantity);
    const isOutOfStock = product.stockQuantity === 0;

    const featuresHTML = product.features
        .map(feature => `<li>${feature}</li>`)
        .join('');

    return `
        <div class="featured-card">
            <img 
                src="${product.imageUrls[0]}" 
                alt="${product.name}" 
                class="product-image"
                onclick="openImageModal('${product.imageUrls[0]}', '${product.name}')"
            >
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <h4>Features:</h4>
                <ul class="product-features">
                    ${featuresHTML}
                </ul>
                <div class="product-price">${formatPrice(product.price, product.currency)}</div>
                <span class="stock-badge ${stockStatus}">${stockText}</span>
                <button 
                    class="btn btn-primary" 
                    data-product-id="${product.id}"
                    ${isOutOfStock ? 'disabled' : ''}
                    onclick="handleAddToCart('${product.id}')"
                >
                    ${isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;
}

// Display products in a container
function displayProducts(productsToDisplay, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (productsToDisplay.length === 0) {
        container.innerHTML = '';
        const noResults = document.getElementById('no-results');
        if (noResults) {
            noResults.style.display = 'block';
        }
        return;
    }

    const noResults = document.getElementById('no-results');
    if (noResults) {
        noResults.style.display = 'none';
    }

    const productsHTML = productsToDisplay
        .map(product => renderProductCard(product))
        .join('');

    container.innerHTML = productsHTML;
}

// Display featured product on homepage
function displayFeaturedProduct() {
    const container = document.getElementById('featured-product-container');
    if (!container) return;

    const featuredProduct = getFeaturedProduct();
    if (featuredProduct) {
        container.innerHTML = renderFeaturedProduct(featuredProduct);
    }
}

// Handle add to cart button click
function handleAddToCart(productId) {
    const product = getProductById(productId);
    if (!product) {
        showNotification('Product not found', 'error');
        return;
    }

    if (!isInStock(productId, 1)) {
        showNotification('This product is out of stock', 'error');
        return;
    }

    addToCart(productId, 1);
    showNotification(`${product.name} added to cart!`, 'success');
}

// Open image modal for enlarged view
function openImageModal(imageUrl, altText) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    
    if (modal && modalImg) {
        modal.style.display = 'block';
        modalImg.src = imageUrl;
        modalImg.alt = altText;
    }
}

// Close image modal
function closeImageModal() {
    const modal = document.getElementById('image-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Category filter functionality
function initCategoryFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get category and filter products
            const category = button.dataset.category;
            const filteredProducts = getProductsByCategory(category);
            displayProducts(filteredProducts, 'products-container');
        });
    });
}

// Show notification message
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#27AE60' : '#E74C3C'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize catalog on page load
document.addEventListener('DOMContentLoaded', () => {
    // Display featured product on homepage
    displayFeaturedProduct();

    // Display all products on products page or homepage
    const productsContainer = document.getElementById('products-container');
    if (productsContainer) {
        const allProducts = getActiveProducts();
        displayProducts(allProducts, 'products-container');
    }

    // Initialize category filters
    initCategoryFilters();

    // Setup modal close functionality
    const modal = document.getElementById('image-modal');
    const closeBtn = document.querySelector('.modal-close');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeImageModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeImageModal();
            }
        });
    }
});

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
