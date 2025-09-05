// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const productModal = document.getElementById('productModal');
const modalClose = document.querySelector('.modal-close');
const productSearchInput = document.getElementById('productSearchInput');
const productSearchBtn = document.getElementById('productSearchBtn');
const productFilterBtns = document.querySelectorAll('.product-filter-btn');
const productSort = document.getElementById('productSort');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// State
let filteredProducts = [...products];
let currentFilter = 'all';
let searchTerm = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    setupEventListeners();
    setupMobileMenu();
});

// Load Products
function loadProducts() {
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found matching your criteria.</div>';
        return;
    }

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" onclick="showProductDetail(${product.id})">
            <div class="product-card-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="product-badge">Featured</span>
            </div>
            <div class="product-card-content">
                <div class="product-card-header">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                </div>
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-number">${product.rating}</span>
                    <span class="review-count">(${product.reviews} reviews)</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-card-footer">
                    <span class="product-price">${product.price}</span>
                    <div class="product-action">
                        <button class="btn-icon" onclick="event.stopPropagation(); addToWishlist(${product.id})">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="btn-icon" onclick="event.stopPropagation(); quickView(${product.id})">
                            <i class="far fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add animation to cards
    animateProducts();
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
        stars += '<i class="far fa-star"></i>';
    }

    return stars;
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    
    if (category === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product => product.category === category);
    }

    // Apply search term if exists
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    // Apply current sort
    sortProducts(productSort.value);

    // Update active button
    productFilterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
}

// Search Products
function searchProducts() {
    searchTerm = productSearchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        filteredProducts = currentFilter === 'all'
            ? [...products]
            : products.filter(product => product.category === currentFilter);
    } else {
        filteredProducts = products.filter(product =>
            (currentFilter === 'all' || product.category === currentFilter) &&
            (product.name.toLowerCase().includes(searchTerm) ||
             product.description.toLowerCase().includes(searchTerm) ||
             product.category.toLowerCase().includes(searchTerm))
        );
    }

    sortProducts(productSort.value);
}

// Sort Products
function sortProducts(sortType) {
    switch (sortType) {
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'reviews':
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'price-low':
            filteredProducts.sort((a, b) => 
                parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''))
            );
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => 
                parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''))
            );
            break;
        default:
            // Featured (original order)
            filteredProducts = currentFilter === 'all'
                ? [...products]
                : products.filter(product => product.category === currentFilter);
            if (searchTerm) {
                filteredProducts = filteredProducts.filter(product =>
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.description.toLowerCase().includes(searchTerm) ||
                    product.category.toLowerCase().includes(searchTerm)
                );
            }
    }

    loadProducts();
}

// Show Product Detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modalBody = document.querySelector('.modal-body');
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-content">
            <span class="modal-category">${product.category}</span>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span class="rating-number">${product.rating}/5.0</span>
                <span class="review-count">(${product.reviews} customer reviews)</span>
            </div>
            <div class="modal-price">${product.price}</div>
            <div class="modal-description">
                <h4>Product Description</h4>
                <p>${product.description}</p>
            </div>
            <div class="modal-review">
                <h4>Customer Review Highlight</h4>
                <p>"${product.detailedReview}"</p>
            </div>
            <div class="modal-actions">
                <button class="btn-primary-large" onclick="purchaseProduct(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Purchase Now
                </button>
                <button class="btn-outline" onclick="addToWishlist(${product.id})">
                    <i class="far fa-heart"></i> Save
                </button>
            </div>
        </div>
    `;

    productModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Quick View (same as detail for now)
function quickView(productId) {
    showProductDetail(productId);
}

// Close Modal
function closeModal() {
    productModal.style.display = 'none';
    document.body.style.overflow = '';
}

// Add to Wishlist
function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`${product.name} has been added to your wishlist!`);
    }
}

// Purchase Product
function purchaseProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`Thank you! You will be redirected to purchase ${product.name}`);
        closeModal();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Search
    productSearchBtn.addEventListener('click', searchProducts);
    productSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchProducts();
        }
    });

    // Filter buttons
    productFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterProducts(btn.dataset.filter);
        });
    });

    // Sort dropdown
    productSort.addEventListener('change', (e) => {
        sortProducts(e.target.value);
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);

    // Close modal on outside click
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && productModal.style.display === 'block') {
            closeModal();
        }
    });
}

// Setup Mobile Menu
function setupMobileMenu() {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        }
    });
}

// Animate Products
function animateProducts() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.product-card').forEach(card => {
        observer.observe(card);
    });
}

// Add animation keyframes if not already in CSS
if (!document.querySelector('#product-animations')) {
    const style = document.createElement('style');
    style.id = 'product-animations';
    style.innerHTML = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}