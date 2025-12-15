// State
let currentCategory = 'rings';
let wishlist = new Set();

// DOM Elements
const productCarousel = document.getElementById('product-carousel');
const categoryTabs = document.querySelectorAll('.category-tab');
const carouselPrev = document.querySelector('.carousel-nav.prev');
const carouselNext = document.querySelector('.carousel-nav.next');

function createProductCard(product) {
    const isWishlisted = wishlist.has(product.id);
    const heartFill = isWishlisted ? 'currentColor' : 'none';
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-card-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="product-wishlist ${isWishlisted ? 'active' : ''}" 
                        data-product-id="${product.id}" 
                        aria-label="Add to wishlist">
                    <svg viewBox="0 0 24 24" fill="${heartFill}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <div class="product-quick-view">
                    <button>Quick View</button>
                </div>
            </div>
            <div class="product-card-info">
                <h3 class="product-card-name">${product.name}</h3>
                <div class="product-card-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    <span class="price-original">${formatPrice(product.originalPrice)}</span>
                </div>
            </div>
        </div>
    `;
}

function renderProducts(category) {
    if (!productCarousel) return;
    
    const productList = PRODUCTS[category] || PRODUCTS.rings;
    productCarousel.innerHTML = productList.map(createProductCard).join('');
    
    // Add wishlist event listeners
    document.querySelectorAll('.product-wishlist').forEach(btn => {
        btn.addEventListener('click', handleWishlistClick);
    });
}


function handleWishlistClick(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const btn = e.currentTarget;
    const productId = parseInt(btn.dataset.productId);
    
    if (wishlist.has(productId)) {
        wishlist.delete(productId);
        btn.classList.remove('active');
        btn.querySelector('svg').setAttribute('fill', 'none');
    } else {
        wishlist.add(productId);
        btn.classList.add('active');
        btn.querySelector('svg').setAttribute('fill', 'currentColor');
        
        // Heart beat animation
        btn.style.animation = 'heartBeat 0.8s ease-in-out';
        setTimeout(() => btn.style.animation = '', 800);
    }
}

function initCategoryTabs() {
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active state
            categoryTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            currentCategory = tab.dataset.category;
            
            // Fade transition
            if (productCarousel) {
                productCarousel.style.opacity = '0';
                productCarousel.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    renderProducts(currentCategory);
                    productCarousel.style.opacity = '1';
                    productCarousel.style.transform = 'translateY(0)';
                }, 300);
            }
        });
    });
}

function initCarouselNav() {
    if (carouselPrev && productCarousel) {
        carouselPrev.addEventListener('click', () => {
            productCarousel.scrollBy({ left: -300, behavior: 'smooth' });
        });
    }
    
    if (carouselNext && productCarousel) {
        carouselNext.addEventListener('click', () => {
            productCarousel.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
}


function initTouchSwipe() {
    if (!productCarousel) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    productCarousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    productCarousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > 50) {
            const scrollAmount = diff > 0 ? 280 : -280;
            productCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    }, { passive: true });
}


function renderRecentlyViewed() {
    const grid = document.getElementById('recently-viewed');
    if (!grid) return;
    
    grid.innerHTML = RECENTLY_VIEWED.map((img, index) => `
        <div class="recently-viewed-item" style="animation-delay: ${index * 0.1}s">
            <img src="${img}" alt="Recently viewed item" loading="lazy">
        </div>
    `).join('');
}

function initProducts() {
    renderProducts(currentCategory);
    renderRecentlyViewed();
    initCategoryTabs();
    initCarouselNav();
    initTouchSwipe();
    
    // Add transition styles
    if (productCarousel) {
        productCarousel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    }
}
