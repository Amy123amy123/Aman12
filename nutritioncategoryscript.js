//nutritioncategoryscript.js

// CART - Uses the same localStorage key as the main page

let selectedProduct = null;

// Update Cart Count (for future if header is added)
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}

// Display Products
function displayProducts2(products) {
    const productsGrid = document.getElementById('productsGrid');
    const resultsCount = document.getElementById('resultsCount');
    
    if (!productsGrid || !resultsCount) return;
    
    resultsCount.textContent = `Showing ${products.length} product${products.length !== 1 ? 's' : ''}`;
    
    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-products" style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <i class="fas fa-search" style="font-size: 80px; color: #333; margin-bottom: 20px;"></i>
                <h3 style="font-size: 28px; margin-bottom: 10px;">No products found</h3>
                <p style="color: #B3B3B3;">Try adjusting your filters</p>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" style="background: #1E1E26; border-radius: 18px; padding: 20px; transition: all 0.3s ease; border: 1px solid rgba(255,255,255,0.1);">
            <div class="product-image-container" style="position: relative; margin-bottom: 15px;">
                <img src="${product.image}" alt="${product.name}" class="product-image" style="width: 100%; height: 250px; object-fit: cover; border-radius: 12px;">
                ${product.discount > 0 ? `<div class="discount-badge" style="position: absolute; top: 10px; right: 10px; background: #FC9145; color: #fff; padding: 8px 15px; border-radius: 20px; font-weight: 700; font-size: 14px;">-${product.discount}%</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category" style="color: #813807; font-size: 12px; font-weight: 600; text-transform: uppercase; margin-bottom: 8px;">${product.category}</div>
                <h3 class="product-name" style="font-size: 18px; margin-bottom: 10px; min-height: 50px; color: #fff;">${product.name}</h3>
                <p class="product-description" style="color: #B3B3B3; font-size: 14px; margin-bottom: 15px; line-height: 1.5;">${product.description}</p>
                <div class="product-rating" style="margin-bottom: 15px;">
                    <span class="stars" style="color: #FFC107; font-size: 16px;">${getStars(product.rating)}</span>
                    <span class="rating-count" style="color: #B3B3B3; font-size: 13px; margin-left: 8px;">(${product.reviews})</span>
                </div>
                <div class="product-footer" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
                    <div class="product-price">
                        <span class="price-current" style="font-size: 24px; font-weight: 700; color: #FC9145;">₹${product.price.toLocaleString()}</span>
                        ${product.originalPrice ? `<span class="price-original" style="font-size: 16px; color: #888; text-decoration: line-through; margin-left: 8px;">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})" style="background: linear-gradient(135deg, #FD8E49, #fc8004); color: #fff; border: none; padding: 12px 24px; border-radius: 25px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; gap: 8px; white-space: nowrap;">
                        <i class="fas fa-cart-plus"></i>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}



// Add to Cart Function
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    localStorage.setItem('nutritionxp_cart', JSON.stringify(cart));
    updateCartCount();
    showToast2(`${product.name} added to cart!`);
}

// Show Toast Notification
function showToast2(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = 'position: fixed; bottom: 30px; right: 30px; background: linear-gradient(135deg, #FD8E49, #fc8004); color: #fff; padding: 18px 28px; border-radius: 12px; box-shadow: 0 8px 25px rgba(253, 142, 73, 0.4); z-index: 10000; display: flex; align-items: center; gap: 12px; font-weight: 600; animation: slideIn 0.3s ease;';
    toast.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 20px;"></i>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Apply Filters
function applyFilters2() {
    let filteredProducts = [...productsData];
    
    // Category Filter
    const categoryCheckboxes = document.querySelectorAll('#protein, #preworkout, #creatine, #bcaa, #vitamins, #fatburner');
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => cb.value);
    
    if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(p => selectedCategories.includes(p.category));
    }
    
    // Price Range Filter
    const minPrice = parseFloat(document.getElementById('minPrice').value);
    const maxPrice = parseFloat(document.getElementById('maxPrice').value);
    filteredProducts = filteredProducts.filter(p => p.price >= minPrice && p.price <= maxPrice);
    
    // Rating Filter
    const selectedRating = document.querySelector('input[name="rating"]:checked')?.value || 0;
    if (selectedRating > 0) {
        filteredProducts = filteredProducts.filter(p => p.rating >= parseFloat(selectedRating));
    }
    
    // Discount Filter
    const discountCheckboxes = document.querySelectorAll('#discount50, #discount40, #discount30, #discount20, #discount10');
    const selectedDiscounts = Array.from(discountCheckboxes)
        .filter(cb => cb.checked)
        .map(cb => parseInt(cb.value));
    
    if (selectedDiscounts.length > 0) {
        const minDiscount = Math.min(...selectedDiscounts);
        filteredProducts = filteredProducts.filter(p => p.discount >= minDiscount);
    }
    
    // Sort Products
    const sortValue = document.getElementById('sortDropdown').value;
    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    displayProducts2(filteredProducts);
}



// Get category from URL
function getCategoryFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('category');
}

// Update page header with category name
function updatePageHeader() {
    const category = getCategoryFromURL();
    const pageHeader = document.querySelector('.page-header h1');
    if (pageHeader && category) {
        pageHeader.textContent = category;
    }
}

// Add toast animation styles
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
    .product-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 30px rgba(252, 145, 69, 0.3);
        border-color: #FC9145;
    }
    .add-to-cart-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(253, 142, 73, 0.5);
    }
`;
document.head.appendChild(style);

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updatePageHeader();
    displayProducts2(productsData);
    updatePriceRange();
    updateCartCount();
});







