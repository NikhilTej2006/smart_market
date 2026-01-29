// Application State
let currentPage = 'landing';
let cart = [];
let selectedCategory = 'All';
let selectedPriceRange = 'All';
let searchQuery = '';

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    initializeProductBrowsing();
    initializeAdminDashboard();
    updateCartBadges();
}

// ============================================
// Page Navigation
// ============================================

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
        currentPage = pageId;
    }
}

function showLandingPage() {
    showPage('landing-page');
}

function showCustomerDashboard() {
    showPage('customer-dashboard');
    updateCartBadges();
}

function showProductBrowsing() {
    showPage('product-browsing');
    renderProducts();
    updateCartBadges();
}

function showCart() {
    showPage('cart-billing');
    renderCart();
    updateCartBadges();
}

function showAdminDashboard() {
    showPage('admin-dashboard');
    renderAdminCharts();
    renderInventoryTable();
}

// ============================================
// Cart Management
// ============================================

function addToCart(product) {
    if (!product.inStock) {
        showToast('error', 'This item is out of stock');
        return;
    }
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartBadges();
    showToast('success', 'Item added to cart', `${product.name} has been added to your cart`);
    
    // Bounce animation on cart icon
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.classList.add('bounce');
        setTimeout(() => cartBtn.classList.remove('bounce'), 300);
    }
}

function updateCartQuantity(id, quantity) {
    if (quantity === 0) {
        cart = cart.filter(item => item.id !== id);
    } else {
        const item = cart.find(item => item.id === id);
        if (item) {
            item.quantity = quantity;
        }
    }
    renderCart();
    updateCartBadges();
}

function removeFromCart(id, name) {
    cart = cart.filter(item => item.id !== id);
    renderCart();
    updateCartBadges();
    showToast('info', 'Item removed', `${name} has been removed from your cart`);
}

function updateCartBadges() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update cart badge in navigation
    const cartBadge = document.getElementById('cart-badge');
    if (cartBadge) {
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }
    
    // Update browse cart badge
    const browseCartBadge = document.getElementById('browse-cart-badge');
    if (browseCartBadge) {
        if (totalItems > 0) {
            browseCartBadge.textContent = totalItems;
            browseCartBadge.classList.remove('hidden');
        } else {
            browseCartBadge.classList.add('hidden');
        }
    }
    
    // Update cart items badge
    const cartItemsBadge = document.getElementById('cart-items-badge');
    if (cartItemsBadge) {
        if (totalItems > 0) {
            cartItemsBadge.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
            cartItemsBadge.className = 'tile-badge badge-purple';
        } else {
            cartItemsBadge.textContent = 'Empty';
            cartItemsBadge.className = 'tile-badge';
        }
    }
    
    // Update checkout tile
    const checkoutTile = document.getElementById('checkout-tile');
    if (checkoutTile) {
        checkoutTile.disabled = totalItems === 0;
    }
    
    // Update cart item count
    const cartItemCount = document.getElementById('cart-item-count');
    if (cartItemCount) {
        cartItemCount.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
    }
}

// ============================================
// Product Browsing
// ============================================

function initializeProductBrowsing() {
    // Setup category filters
    const categories = ['All', 'Fruits', 'Bakery', 'Dairy', 'Seafood', 'Grains', 'Oils', 'Spreads', 'Beverages', 'Vegetables'];
    const categoryFilters = document.getElementById('category-filters');
    if (categoryFilters) {
        categoryFilters.innerHTML = categories.map(category => `
            <button class="filter-option ${selectedCategory === category ? 'active' : ''}" 
                    onclick="selectCategory('${category}')">
                ${category}
            </button>
        `).join('');
    }
    
    // Setup price filters
    const priceRanges = ['All', 'Under $5', '$5-$10', 'Over $10'];
    const priceFilters = document.getElementById('price-filters');
    if (priceFilters) {
        priceFilters.innerHTML = priceRanges.map(range => `
            <button class="filter-option ${selectedPriceRange === range ? 'active' : ''}" 
                    onclick="selectPriceRange('${range}')">
                ${range}
            </button>
        `).join('');
    }
}

function selectCategory(category) {
    selectedCategory = category;
    initializeProductBrowsing();
    renderProducts();
    updateClearFiltersButton();
}

function selectPriceRange(range) {
    selectedPriceRange = range;
    initializeProductBrowsing();
    renderProducts();
    updateClearFiltersButton();
}

function filterProducts() {
    searchQuery = document.getElementById('product-search')?.value || '';
    renderProducts();
}

function clearFilters() {
    selectedCategory = 'All';
    selectedPriceRange = 'All';
    searchQuery = '';
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.value = '';
    }
    initializeProductBrowsing();
    renderProducts();
    updateClearFiltersButton();
}

function updateClearFiltersButton() {
    const clearFiltersDiv = document.getElementById('clear-filters');
    if (clearFiltersDiv) {
        if (selectedCategory !== 'All' || selectedPriceRange !== 'All' || searchQuery !== '') {
            clearFiltersDiv.style.display = 'block';
        } else {
            clearFiltersDiv.style.display = 'none';
        }
    }
}

function renderProducts() {
    const filteredProducts = mockProducts.filter(product => {
        const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesPrice = selectedPriceRange === 'All' ||
            (selectedPriceRange === 'Under $5' && product.price < 5) ||
            (selectedPriceRange === '$5-$10' && product.price >= 5 && product.price <= 10) ||
            (selectedPriceRange === 'Over $10' && product.price > 10);
        const matchesSearch = searchQuery === '' || 
            product.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesPrice && matchesSearch;
    });
    
    const productGrid = document.getElementById('product-grid');
    const productCount = document.getElementById('product-count');
    
    if (productCount) {
        productCount.innerHTML = `Showing <strong>${filteredProducts.length}</strong> ${filteredProducts.length === 1 ? 'product' : 'products'}`;
    }
    
    if (productGrid) {
        if (filteredProducts.length === 0) {
            productGrid.innerHTML = `
                <div class="empty-cart" style="grid-column: 1 / -1;">
                    <div class="empty-cart-icon">
                        <i class="fas fa-exclamation-circle"></i>
                    </div>
                    <h3 class="empty-cart-title">No products found</h3>
                    <p class="empty-cart-text">Try adjusting your filters or search query</p>
                </div>
            `;
        } else {
            productGrid.innerHTML = filteredProducts.map(product => `
                <div class="product-card">
                    <div class="product-image-container">
                        <img src="https://source.unsplash.com/400x300/?${encodeURIComponent(product.image)}" 
                             alt="${product.name}" 
                             class="product-image"
                             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2Y5ZmFmYiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5Y2EzYWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZSBub3QgYXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg=='">
                        ${!product.inStock ? `
                            <div class="product-badge-overlay">
                                <span class="badge badge-secondary">Out of Stock</span>
                            </div>
                        ` : ''}
                        ${product.inStock && product.stock < 10 ? `
                            <span class="product-badge-top badge badge-amber">Low Stock</span>
                        ` : ''}
                    </div>
                    <div class="product-info">
                        <span class="product-category-badge">${product.category}</span>
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-stock">Stock: ${product.stock} units</p>
                        <div class="product-footer">
                            <span class="product-price">$${product.price.toFixed(2)}</span>
                            <button class="btn btn-primary product-add-btn" 
                                    onclick="addProductToCart('${product.id}')"
                                    ${!product.inStock ? 'disabled' : ''}>
                                <i class="fas fa-plus"></i>
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    updateClearFiltersButton();
}

// Fix for addToCart - need to pass product object properly
function addProductToCart(productId) {
    const product = mockProducts.find(p => p.id === productId);
    if (product) {
        addToCart(product);
    }
}

// ============================================
// Cart Rendering
// ============================================

function renderCart() {
    const emptyCart = document.getElementById('empty-cart');
    const cartContent = document.getElementById('cart-content');
    const cartItemsList = document.getElementById('cart-items-list');
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartContent) cartContent.classList.add('hidden');
    } else {
        if (emptyCart) emptyCart.style.display = 'none';
        if (cartContent) cartContent.classList.remove('hidden');
        
        if (cartItemsList) {
            cartItemsList.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-content">
                        <div class="cart-item-image">
                            <img src="https://source.unsplash.com/200x200/?${encodeURIComponent(item.image)}" 
                                 alt="${item.name}"
                                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y5ZmFmYiIvPjwvc3ZnPg=='">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-header">
                                <div>
                                    <h3 class="cart-item-name">${item.name}</h3>
                                    <span class="badge badge-secondary">${item.category}</span>
                                </div>
                                <button class="cart-item-remove" onclick="removeFromCart('${item.id}', '${item.name.replace(/'/g, "\\'")}')">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                            <div class="cart-item-controls">
                                <div class="quantity-controls">
                                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity - 1})">
                                        <i class="fas fa-minus"></i>
                                    </button>
                                    <span class="quantity-value">${item.quantity}</span>
                                    <button class="quantity-btn" onclick="updateCartQuantity('${item.id}', ${item.quantity + 1})" ${item.quantity >= item.stock ? 'disabled' : ''}>
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                <div class="cart-item-pricing">
                                    <p class="cart-item-unit-price">$${item.price.toFixed(2)} each</p>
                                    <p class="cart-item-total-price">$${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        
        updateBilling();
    }
}

function updateBilling() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const discount = subtotal > 50 ? subtotal * 0.05 : 0;
    const total = subtotal + tax - discount;
    
    document.getElementById('billing-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('billing-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('billing-total').textContent = `$${total.toFixed(2)}`;
    
    const discountRow = document.getElementById('discount-row');
    const discountAmount = document.getElementById('billing-discount');
    const discountMessage = document.getElementById('discount-message');
    const discountAmountSpan = document.getElementById('discount-amount');
    
    if (discount > 0) {
        if (discountRow) discountRow.style.display = 'flex';
        if (discountAmount) discountAmount.textContent = `-$${discount.toFixed(2)}`;
        if (discountMessage) discountMessage.style.display = 'block';
        if (discountAmountSpan) discountAmountSpan.textContent = discount.toFixed(2);
    } else {
        if (discountRow) discountRow.style.display = 'none';
        if (discountMessage) discountMessage.style.display = 'none';
    }
}

function handleCheckout() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    }
    
    setTimeout(() => {
        if (checkoutBtn) {
            checkoutBtn.disabled = false;
            checkoutBtn.innerHTML = '<i class="fas fa-credit-card"></i> Generate Bill';
        }
        showReceipt();
        showToast('success', 'Payment successful!', 'Your order has been processed');
    }, 2000);
}

function showReceipt() {
    const modal = document.getElementById('receipt-modal');
    if (modal) {
        modal.classList.remove('hidden');
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.08;
        const discount = subtotal > 50 ? subtotal * 0.05 : 0;
        const total = subtotal + tax - discount;
        
        // Generate order ID
        const orderId = 'SS-' + Date.now().toString().slice(-6);
        document.getElementById('receipt-order-id').textContent = `Order #${orderId}`;
        
        // Render receipt items
        const receiptItems = document.getElementById('receipt-items');
        if (receiptItems) {
            receiptItems.innerHTML = cart.map(item => `
                <div class="receipt-item-row">
                    <span>${item.quantity}x ${item.name}</span>
                    <span>$${(item.price * item.quantity).toFixed(2)}</span>
                </div>
            `).join('');
        }
        
        // Update receipt totals
        document.getElementById('receipt-subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('receipt-tax').textContent = `$${tax.toFixed(2)}`;
        document.getElementById('receipt-total').textContent = `$${total.toFixed(2)}`;
        
        const receiptDiscountRow = document.getElementById('receipt-discount-row');
        const receiptDiscount = document.getElementById('receipt-discount');
        if (discount > 0) {
            if (receiptDiscountRow) receiptDiscountRow.style.display = 'flex';
            if (receiptDiscount) receiptDiscount.textContent = `-$${discount.toFixed(2)}`;
        } else {
            if (receiptDiscountRow) receiptDiscountRow.style.display = 'none';
        }
        
        // Update date
        document.getElementById('receipt-date').textContent = new Date().toLocaleString();
    }
}

function closeReceipt() {
    const modal = document.getElementById('receipt-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function downloadReceipt() {
    showToast('info', 'Download started', 'Your receipt will be downloaded shortly');
}

function continueShopping() {
    cart = [];
    closeReceipt();
    showCustomerDashboard();
    updateCartBadges();
}

// ============================================
// Admin Dashboard
// ============================================

function initializeAdminDashboard() {
    // Calculate low stock count
    const lowStockCount = mockInventory.filter(item => item.status === 'low' || item.status === 'critical').length;
    document.getElementById('low-stock-count').textContent = lowStockCount;
    document.getElementById('inventory-alert-badge').textContent = `${lowStockCount} alerts`;
}

function renderAdminCharts() {
    renderRevenueChart();
    renderProductChart();
    renderCategoryChart();
}

function renderRevenueChart() {
    const canvas = document.getElementById('revenue-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;
    
    const data = mockSalesData;
    const maxSales = Math.max(...data.map(d => d.sales));
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw line chart
    ctx.strokeStyle = '#1e40af';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((point, index) => {
        const x = padding + (index + 0.5) * barWidth;
        const y = padding + chartHeight - (point.sales / maxSales) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
        
        // Draw point
        ctx.fillStyle = '#1e40af';
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
    });
    
    ctx.stroke();
    
    // Draw labels
    ctx.fillStyle = '#9ca3af';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    data.forEach((point, index) => {
        const x = padding + (index + 0.5) * barWidth;
        ctx.fillText(point.name, x, height - 10);
    });
}

function renderProductChart() {
    const canvas = document.getElementById('product-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth;
    const height = 300;
    canvas.width = width;
    canvas.height = height;
    
    const data = mockProductSalesData;
    const maxSales = Math.max(...data.map(d => d.sales));
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Draw bars
    data.forEach((point, index) => {
        const x = padding + index * barWidth + barWidth * 0.1;
        const barHeight = (point.sales / maxSales) * chartHeight;
        const y = padding + chartHeight - barHeight;
        
        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
        gradient.addColorStop(0, '#1e40af');
        gradient.addColorStop(1, '#3b82f6');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
        
        // Draw rounded top
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.arcTo(x, y - 8, x + barWidth * 0.8, y - 8, 8);
        ctx.arcTo(x + barWidth * 0.8, y, x + barWidth * 0.8, y, 8);
        ctx.fill();
        
        // Draw label
        ctx.fillStyle = '#9ca3af';
        ctx.font = '12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(point.product, x + barWidth * 0.4, height - 10);
    });
}

function renderCategoryChart() {
    const canvas = document.getElementById('category-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.parentElement.clientWidth;
    const height = 250;
    canvas.width = width;
    canvas.height = height;
    
    const data = mockCategoryData;
    const total = data.reduce((sum, d) => sum + d.value, 0);
    const colors = ['#1e40af', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 3;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    let currentAngle = -Math.PI / 2;
    
    data.forEach((point, index) => {
        const sliceAngle = (point.value / total) * Math.PI * 2;
        
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();
        
        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${point.name} ${Math.round((point.value / total) * 100)}%`, labelX, labelY);
        
        currentAngle += sliceAngle;
    });
}

function renderInventoryTable() {
    const tbody = document.getElementById('inventory-tbody');
    if (!tbody) return;
    
    tbody.innerHTML = mockInventory.map(item => {
        let statusBadge = '';
        if (item.status === 'healthy') {
            statusBadge = '<span class="badge badge-green">Healthy</span>';
        } else if (item.status === 'low') {
            statusBadge = '<span class="badge badge-amber">Low Stock</span>';
        } else {
            statusBadge = '<span class="badge badge-secondary pulse" style="background-color: #fee2e2; color: #dc2626; border-color: #dc2626;">Critical</span>';
        }
        
        const reorderButton = (item.status === 'low' || item.status === 'critical') ? 
            `<button class="btn btn-outline btn-sm" onclick="handleReorder('${item.product.replace(/'/g, "\\'")}')">Reorder</button>` : '';
        
        return `
            <tr>
                <td class="font-medium">${item.product}</td>
                <td><span class="badge badge-secondary">${item.category}</span></td>
                <td>${item.stock} units</td>
                <td>${statusBadge}</td>
                <td class="text-right">${reorderButton}</td>
            </tr>
        `;
    }).join('');
}

function handleReorder(productName) {
    showToast('success', 'Reorder request sent', `${productName} has been added to the reorder queue`);
}

// ============================================
// Toast Notifications
// ============================================

function showToast(type, title, description = '') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-title">${title}</div>
        ${description ? `<div class="toast-description">${description}</div>` : ''}
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ============================================
// Event Listeners Setup
// ============================================

function setupEventListeners() {
    // Close receipt modal on overlay click
    const modalOverlay = document.querySelector('.modal-overlay');
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeReceipt);
    }
    
    // Prevent cart item clicks from bubbling
    document.addEventListener('click', function(e) {
        if (e.target.closest('.cart-item')) {
            e.stopPropagation();
        }
    });
}

// Make functions globally available
window.showLandingPage = showLandingPage;
window.showCustomerDashboard = showCustomerDashboard;
window.showProductBrowsing = showProductBrowsing;
window.showCart = showCart;
window.showAdminDashboard = showAdminDashboard;
window.addToCart = addToCart;
window.addProductToCart = addProductToCart;
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;
window.selectCategory = selectCategory;
window.selectPriceRange = selectPriceRange;
window.filterProducts = filterProducts;
window.clearFilters = clearFilters;
window.handleCheckout = handleCheckout;
window.closeReceipt = closeReceipt;
window.downloadReceipt = downloadReceipt;
window.continueShopping = continueShopping;
window.handleReorder = handleReorder;
