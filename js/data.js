
const PRODUCTS = {
    rings: [
        { 
            id: 1, 
            name: 'Twisted Petal Gold Bracelet', 
            price: 79904, 
            originalPrice: 89904, 
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80' 
        },
        { 
            id: 2, 
            name: 'Classic Solitaire Diamond Ring', 
            price: 125000, 
            originalPrice: 145000, 
            image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&q=80' 
        },
        { 
            id: 3, 
            name: 'Infinity Gold Band', 
            price: 45000, 
            originalPrice: 52000, 
            image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&q=80' 
        },
        { 
            id: 4, 
            name: 'Rose Gold Engagement Ring', 
            price: 189000, 
            originalPrice: 210000, 
            image: 'https://images.unsplash.com/photo-1589674781759-c21c37956a44?w=400&q=80' 
        },
        { 
            id: 5, 
            name: 'Diamond Cluster Ring', 
            price: 156000, 
            originalPrice: 175000, 
            image: 'https://images.unsplash.com/photo-1600721391776-b5cd0e0048f9?w=400&q=80' 
        },
    ],
    
    earrings: [
        { 
            id: 6, 
            name: 'Pearl Drop Earrings', 
            price: 35000, 
            originalPrice: 42000, 
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80' 
        },
        { 
            id: 7, 
            name: 'Diamond Studs', 
            price: 89000, 
            originalPrice: 99000, 
            image: 'https://images.unsplash.com/photo-1588444968576-92d5c88dbc13?w=400&q=80' 
        },
        { 
            id: 8, 
            name: 'Gold Hoop Earrings', 
            price: 28000, 
            originalPrice: 32000, 
            image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&q=80' 
        },
        { 
            id: 9, 
            name: 'Chandelier Earrings', 
            price: 67000, 
            originalPrice: 78000, 
            image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&q=80' 
        },
    ],
    
    pendants: [
        { 
            id: 10, 
            name: 'Heart Pendant Necklace', 
            price: 52000, 
            originalPrice: 62000, 
            image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&q=80' 
        },
        { 
            id: 11, 
            name: 'Diamond Solitaire Pendant', 
            price: 145000, 
            originalPrice: 165000, 
            image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' 
        },
        { 
            id: 12, 
            name: 'Emerald Drop Pendant', 
            price: 198000, 
            originalPrice: 225000, 
            image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' 
        },
    ],
    
    bracelets: [
        { 
            id: 13, 
            name: 'Tennis Bracelet', 
            price: 275000, 
            originalPrice: 310000, 
            image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80' 
        },
        { 
            id: 14, 
            name: 'Gold Chain Bracelet', 
            price: 45000, 
            originalPrice: 52000, 
            image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&q=80' 
        },
        { 
            id: 15, 
            name: 'Charm Bracelet', 
            price: 38000, 
            originalPrice: 45000, 
            image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=400&q=80' 
        },
    ]
};

const TESTIMONIALS = [
    {
        id: 1,
        name: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
        text: '"The craftsmanship is absolutely stunning. My engagement ring sparkles like nothing I\'ve ever seen. Kilangi truly understands elegance."',
        rating: 5
    },
    {
        id: 2,
        name: 'Ananya Patel',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
        text: '"I ordered a custom pendant for my mother\'s birthday. The attention to detail was incredible, and it arrived beautifully packaged."',
        rating: 5
    },
    {
        id: 3,
        name: 'Meera Reddy',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
        text: '"The quality is exceptional. I\'ve been wearing my Kilangi earrings daily for months and they still look brand new. Highly recommend!"',
        rating: 5
    },
    {
        id: 4,
        name: 'Riya Kapoor',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80',
        text: '"Customer service went above and beyond. They helped me find the perfect anniversary gift. The bracelet was absolutely perfect!"',
        rating: 5
    },
    {
        id: 5,
        name: 'Kavya Singh',
        avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80',
        text: '"From browsing to delivery, the experience was seamless. The jewelry exceeded my expectations in every way possible."',
        rating: 5
    }
];

const RECENTLY_VIEWED = [
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&q=80',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=150&q=80',
    'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=150&q=80',
    'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=150&q=80',
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=150&q=80',
    'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=150&q=80',
    'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=150&q=80',
    'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=150&q=80',
];
