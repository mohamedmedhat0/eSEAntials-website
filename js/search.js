// Search Functionality

// Search products by query
function searchProducts(query) {
    if (!query || query.trim() === '') {
        return getActiveProducts();
    }

    const searchTerm = query.toLowerCase().trim();
    const activeProducts = getActiveProducts();

    return activeProducts.filter(product => {
        const nameMatch = product.name.toLowerCase().includes(searchTerm);
        const descriptionMatch = product.description.toLowerCase().includes(searchTerm);
        const categoryMatch = product.category.toLowerCase().includes(searchTerm);
        
        // Also search in features
        const featuresMatch = product.features.some(feature => 
            feature.toLowerCase().includes(searchTerm)
        );

        return nameMatch || descriptionMatch || categoryMatch || featuresMatch;
    });
}

// Handle search input
function handleSearch(event) {
    const query = event.target.value;
    const results = searchProducts(query);
    
    displayProducts(results, 'products-container');
    
    // Reset category filter to show all when searching
    if (query.trim() !== '') {
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        const allButton = document.querySelector('.category-btn[data-category="all"]');
        if (allButton) {
            allButton.classList.add('active');
        }
    }
}

// Debounce function to limit search frequency
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    
    if (searchInput) {
        // Use debounced search to avoid too many updates while typing
        const debouncedSearch = debounce(handleSearch, 300);
        searchInput.addEventListener('input', debouncedSearch);
    }
});
