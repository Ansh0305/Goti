

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initProducts();
    initTestimonials();
    initUI();
    
    console.log('🌟 Kilangi Jewelry - Website Initialized');
});

// Preload images after initial render
setTimeout(() => {
    const imagesToPreload = [
        ...Object.values(PRODUCTS).flat().map(p => p.image),
        ...TESTIMONIALS.map(t => t.avatar)
    ];
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}, 2000);
