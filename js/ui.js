

// DOM Elements
const header = document.getElementById('header');
const newsletterForm = document.getElementById('newsletter-form');

function handleHeaderScroll() {
    if (!header) return;
    
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}


function initScrollAnimations() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(el => observer.observe(el));
}


function initNewsletterForm() {
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const input = newsletterForm.querySelector('input');
        const button = newsletterForm.querySelector('button');
        
        button.textContent = 'Subscribing...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Subscribed! ✓';
            button.style.backgroundColor = '#22c55e';
            input.value = '';
            
            setTimeout(() => {
                button.textContent = 'Subscribe';
                button.style.backgroundColor = '';
                button.disabled = false;
            }, 2000);
        }, 1000);
    });
}


function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
}


function initHoverEffects() {
    // Gift card parallax
    document.querySelectorAll('.gift-card img').forEach(img => {
        const parent = img.parentElement;
        
        parent.addEventListener('mousemove', (e) => {
            const rect = parent.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            img.style.transform = `scale(1.08) translate(${x * 10}px, ${y * 10}px)`;
        });
        
        parent.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
    
    // Social links
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px) rotate(5deg)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) rotate(0)';
        });
    });
    
    // Header actions
    document.querySelectorAll('.header-action').forEach(action => {
        action.addEventListener('click', () => {
            action.style.animation = 'pulse 0.3s ease';
            setTimeout(() => action.style.animation = '', 300);
        });
    });
}


function initAnnouncementBar() {
    const bar = document.querySelector('.announcement-bar p');
    if (!bar) return;
    
    const content = bar.innerHTML;
    bar.innerHTML = content + ' ✦ ' + content + ' ✦ ' + content;
}


function initUI() {
    handleHeaderScroll();
    initScrollAnimations();
    initNewsletterForm();
    initSmoothScroll();
    initHoverEffects();
    initAnnouncementBar();
    
    // Scroll listener
    window.addEventListener('scroll', debounce(handleHeaderScroll, 10));
}
