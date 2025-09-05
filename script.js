// DOM Elements
const blogGrid = document.getElementById('blogGrid');
const featuredGrid = document.getElementById('featuredGrid');
const popularPosts = document.getElementById('popularPosts');
const pagination = document.getElementById('pagination');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterButtons = document.querySelectorAll('.filter-btn');
const categoryLinks = document.querySelectorAll('[data-category]');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// State
let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [...blogArticles];
let currentFilter = 'all';
let searchTerm = '';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFeaturedArticles();
    loadBlogArticles();
    loadPopularPosts();
    setupEventListeners();
    setupMobileMenu();
    setupNewsletterForm();
});

// Load Featured Articles
function loadFeaturedArticles() {
    const featured = blogArticles.filter(article => article.featured).slice(0, 3);
    
    featuredGrid.innerHTML = featured.map(article => `
        <article class="blog-card featured-card" onclick="window.location.href='article.html?id=${article.id}'" style="cursor: pointer;">
            <div class="blog-card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <span class="blog-category">${article.category}</span>
            </div>
            <div class="blog-card-content">
                <h3 class="blog-card-title">${article.title}</h3>
                <div class="blog-card-meta">
                    <span><i class="far fa-calendar"></i> ${formatDate(article.date)}</span>
                    <span><i class="far fa-clock"></i> ${article.readTime}</span>
                </div>
                <p class="blog-card-excerpt">${article.excerpt}</p>
                <a href="article.html?id=${article.id}" class="read-more">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
}

// Load Blog Articles with Pagination
function loadBlogArticles() {
    const start = (currentPage - 1) * articlesPerPage;
    const end = start + articlesPerPage;
    const paginatedArticles = filteredArticles.slice(start, end);
    
    if (paginatedArticles.length === 0) {
        blogGrid.innerHTML = '<p class="no-results">No articles found matching your criteria.</p>';
        pagination.innerHTML = '';
        return;
    }
    
    blogGrid.innerHTML = paginatedArticles.map(article => `
        <article class="blog-card" onclick="window.location.href='article.html?id=${article.id}'" style="cursor: pointer;">
            <div class="blog-card-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
                <span class="blog-category">${article.category}</span>
            </div>
            <div class="blog-card-content">
                <h3 class="blog-card-title">${article.title}</h3>
                <div class="blog-card-meta">
                    <span><i class="far fa-calendar"></i> ${formatDate(article.date)}</span>
                    <span><i class="far fa-user"></i> ${article.author}</span>
                </div>
                <p class="blog-card-excerpt">${article.excerpt}</p>
                <a href="article.html?id=${article.id}" class="read-more">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
    
    loadPagination();
}

// Load Pagination
function loadPagination() {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `<button onclick="changePage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            paginationHTML += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += `<span>...</span>`;
        }
    }
    
    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `<button onclick="changePage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

// Change Page
function changePage(page) {
    currentPage = page;
    loadBlogArticles();
    document.getElementById('blog').scrollIntoView({ behavior: 'smooth' });
}

// Load Popular Posts
function loadPopularPosts() {
    const popular = [...blogArticles]
        .sort((a, b) => Math.random() - 0.5)
        .slice(0, 4);
    
    popularPosts.innerHTML = popular.map(article => `
        <div class="popular-post" onclick="window.location.href='article.html?id=${article.id}'" style="cursor: pointer;">
            <div class="popular-post-image">
                <img src="${article.image}" alt="${article.title}" loading="lazy">
            </div>
            <div class="popular-post-content">
                <h4 class="popular-post-title">${article.title.substring(0, 50)}...</h4>
                <span class="popular-post-date">${formatDate(article.date)}</span>
            </div>
        </div>
    `).join('');
}

// Filter Articles
function filterArticles(category) {
    currentFilter = category;
    currentPage = 1;
    
    if (category === 'all') {
        filteredArticles = [...blogArticles];
    } else {
        filteredArticles = blogArticles.filter(article => article.category === category);
    }
    
    // Apply search term if exists
    if (searchTerm) {
        filteredArticles = filteredArticles.filter(article => 
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    loadBlogArticles();
    
    // Update active filter button
    filterButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
}

// Search Articles
function searchArticles() {
    searchTerm = searchInput.value.trim();
    currentPage = 1;
    
    if (!searchTerm) {
        filteredArticles = currentFilter === 'all' 
            ? [...blogArticles]
            : blogArticles.filter(article => article.category === currentFilter);
    } else {
        filteredArticles = blogArticles.filter(article => 
            (currentFilter === 'all' || article.category === currentFilter) &&
            (article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
             article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
             article.category.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }
    
    loadBlogArticles();
}



// Format Date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Setup Event Listeners
function setupEventListeners() {
    // Search
    searchBtn.addEventListener('click', searchArticles);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchArticles();
        }
    });
    
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterArticles(btn.dataset.filter);
        });
    });
    
    // Category links
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            filterArticles(category);
            document.getElementById('blog').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterArticles(category);
            document.getElementById('blog').scrollIntoView({ behavior: 'smooth' });
        });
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

// Setup Newsletter Form
function setupNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            alert(`Thank you for subscribing with email: ${email}`);
            newsletterForm.reset();
        });
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#0') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Simplified animation without position changes
function addCardAnimations() {
    const cards = document.querySelectorAll('.blog-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease';
            card.style.opacity = '1';
        }, index * 50);
    });
}

// Call after loading articles
setTimeout(addCardAnimations, 100);