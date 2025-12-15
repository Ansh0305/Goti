
// State
let currentTestimonial = 0;

// DOM Elements
const customerAvatars = document.getElementById('customer-avatars');
const testimonialsSlider = document.getElementById('testimonials-slider');


function renderCustomerAvatars() {
    if (!customerAvatars) return;
    
    customerAvatars.innerHTML = TESTIMONIALS.map((t, index) => `
        <div class="customer-avatar ${index === currentTestimonial ? 'active' : ''}" 
             data-index="${index}">
            <img src="${t.avatar}" alt="${t.name}" loading="lazy">
        </div>
    `).join('');
    
    // Add click events
    document.querySelectorAll('.customer-avatar').forEach(avatar => {
        avatar.addEventListener('click', () => {
            setActiveTestimonial(parseInt(avatar.dataset.index));
        });
    });
}


function renderCurrentTestimonial() {
    if (!testimonialsSlider) return;
    
    const t = TESTIMONIALS[currentTestimonial];
    const stars = Array(t.rating).fill(
        '<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>'
    ).join('');
    
    const dots = TESTIMONIALS.map((_, i) => `
        <button class="testimonial-dot ${i === currentTestimonial ? 'active' : ''}" 
                data-index="${i}" 
                aria-label="Go to testimonial ${i + 1}"></button>
    `).join('');
    
    testimonialsSlider.innerHTML = `
        <div class="testimonial-item">
            <div class="testimonial-stars">${stars}</div>
            <p class="testimonial-text">${t.text}</p>
            <p class="testimonial-author">— ${t.name}</p>
        </div>
        <div class="testimonial-dots">${dots}</div>
    `;
    
    // Add dot click events
    document.querySelectorAll('.testimonial-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            setActiveTestimonial(parseInt(dot.dataset.index));
        });
    });
}

function setActiveTestimonial(index) {
    currentTestimonial = index;
    
    // Update avatar states
    document.querySelectorAll('.customer-avatar').forEach((avatar, i) => {
        avatar.classList.toggle('active', i === index);
    });
    
    // Fade transition
    const item = testimonialsSlider?.querySelector('.testimonial-item');
    if (item) {
        item.style.opacity = '0';
        item.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            renderCurrentTestimonial();
            const newItem = testimonialsSlider.querySelector('.testimonial-item');
            if (newItem) {
                newItem.style.opacity = '1';
                newItem.style.transform = 'translateY(0)';
            }
        }, 200);
    } else {
        renderCurrentTestimonial();
    }
}


function startTestimonialRotation() {
    setInterval(() => {
        const nextIndex = (currentTestimonial + 1) % TESTIMONIALS.length;
        setActiveTestimonial(nextIndex);
    }, 5000);
}

function initTestimonials() {
    renderCustomerAvatars();
    renderCurrentTestimonial();
    startTestimonialRotation();
}
