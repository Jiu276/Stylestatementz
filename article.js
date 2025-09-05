// Get article ID from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const articleId = parseInt(urlParams.get('id')) || 1;

// DOM Elements
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// Load Article Data
function loadArticle() {
    const article = blogArticles.find(a => a.id === articleId);
    
    if (!article) {
        window.location.href = 'index.html';
        return;
    }

    // Update page title
    document.title = `${article.title} - Stylestatementz`;

    // Update hero section
    const heroSection = document.getElementById('articleHero');
    heroSection.style.backgroundImage = `url(${article.image})`;

    // Update breadcrumb
    document.getElementById('breadcrumbCategory').textContent = capitalizeFirst(article.category);
    document.getElementById('breadcrumbCategory').href = `index.html#blog`;
    document.getElementById('breadcrumbTitle').textContent = article.title.substring(0, 30) + '...';

    // Update article header
    document.getElementById('articleTitle').textContent = article.title;
    document.getElementById('articleDate').textContent = formatDate(article.date);
    document.getElementById('articleAuthor').textContent = article.author;
    document.getElementById('articleReadTime').textContent = article.readTime;
    document.getElementById('articleCategory').textContent = capitalizeFirst(article.category);

    // Update featured image
    document.getElementById('articleImage').src = article.image;
    document.getElementById('articleImage').alt = article.title;

    // Update article content
    const contentDiv = document.getElementById('articleContent');
    contentDiv.innerHTML = formatArticleContent(article.content);

    // Update author info
    document.getElementById('authorName').textContent = article.author;
    updateAuthorAvatar(article.author);

    // Load related articles
    loadRelatedArticles(article.category, article.id);

    // Load popular posts
    loadPopularPosts();
}

// Format article content with proper HTML structure
function formatArticleContent(content) {
    const paragraphs = content.split('\n\n');
    let formattedContent = '';
    
    paragraphs.forEach((para, index) => {
        if (para.trim()) {
            // Add subheadings for better structure
            if (index === 2) {
                formattedContent += '<h2>Key Highlights</h2>';
            }
            if (index === 5) {
                formattedContent += '<h2>Expert Tips</h2>';
            }
            
            formattedContent += `<p>${para.trim()}</p>`;
            
            // Add a relevant image in the middle
            if (index === 3) {
                formattedContent += `
                    <figure>
                        <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&h=400&fit=crop" alt="Article illustration">
                        <figcaption>Style inspiration for the season</figcaption>
                    </figure>
                `;
            }
        }
    });
    
    return formattedContent;
}

// Update author avatar based on name
function updateAuthorAvatar(authorName) {
    const avatarMap = {
        'Emma Chen': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        'Sarah Mitchell': 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        'Michael Brown': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        'Alex Johnson': 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        'Lisa Wong': 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
        'David Kim': 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
        'Rachel Green': 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop',
        'Tom Wilson': 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
        'Jennifer Lee': 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop',
        'Maya Patel': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop'
    };
    
    document.getElementById('authorAvatar').src = avatarMap[authorName] || avatarMap['Emma Chen'];
}

// Load related articles
function loadRelatedArticles(category, currentId) {
    const related = blogArticles
        .filter(article => article.category === category && article.id !== currentId)
        .slice(0, 3);
    
    if (related.length === 0) {
        // If no articles in same category, show random articles
        const randomArticles = blogArticles
            .filter(article => article.id !== currentId)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
        displayRelatedArticles(randomArticles);
    } else {
        displayRelatedArticles(related);
    }
}

// Display related articles
function displayRelatedArticles(articles) {
    const relatedGrid = document.getElementById('relatedArticles');
    
    relatedGrid.innerHTML = articles.map(article => `
        <div class="related-card" onclick="goToArticle(${article.id})">
            <div class="related-card-image">
                <img src="${article.image}" alt="${article.title}">
            </div>
            <div class="related-card-content">
                <h3 class="related-card-title">${article.title.substring(0, 50)}...</h3>
                <span class="related-card-date">${formatDate(article.date)}</span>
            </div>
        </div>
    `).join('');
}

// Load popular posts
function loadPopularPosts() {
    const popular = [...blogArticles]
        .sort(() => Math.random() - 0.5)
        .slice(0, 4);
    
    const popularPosts = document.getElementById('popularPosts');
    if (popularPosts) {
        popularPosts.innerHTML = popular.map(article => `
            <div class="popular-post" onclick="goToArticle(${article.id})">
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
}

// Navigate to article
function goToArticle(id) {
    window.location.href = `article.html?id=${id}`;
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Share functions
function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    return false;
}

function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(document.getElementById('articleTitle').textContent);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
    return false;
}

function shareOnPinterest() {
    const url = encodeURIComponent(window.location.href);
    const image = encodeURIComponent(document.getElementById('articleImage').src);
    const description = encodeURIComponent(document.getElementById('articleTitle').textContent);
    window.open(`https://pinterest.com/pin/create/button/?url=${url}&media=${image}&description=${description}`, '_blank');
    return false;
}

function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
    return false;
}

function shareByEmail() {
    const subject = encodeURIComponent(document.getElementById('articleTitle').textContent);
    const body = encodeURIComponent(`Check out this article: ${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    return false;
}

// Comment form handling
const commentForm = document.getElementById('commentForm');
if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your comment! It will be reviewed and posted soon.');
        commentForm.reset();
    });
}

// Newsletter form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
        newsletterForm.reset();
    });
}

// Mobile menu toggle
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadArticle();
});