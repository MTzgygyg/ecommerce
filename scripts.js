// ============================================
// CAROUSEL FUNCTIONALITY
// ============================================

let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide') || [];
const totalSlides = slides.length;

// Initialize carousel dots
function initCarousel() {
    if (totalSlides === 0) return;
    
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
    
    // Auto-advance carousel every 5 seconds
    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }, 5000);
}

// Update carousel position and dots
function updateCarousel() {
    if (totalSlides === 0) return;
    
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        if (index === currentSlide) {
            dot.classList.add('active');
        }
    });
}

// Next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

// Previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

// Go to specific slide
function goToSlide(n) {
    currentSlide = n % totalSlides;
    updateCarousel();
}

// ============================================
// RICK OWENS E-COMMERCE - JAVASCRIPT
// ============================================

// Product Database
const products = [
    {
        id: 1,
        name: "Shadow Silk Drape Dress",
        category: "dresses",
        price: 2450,
        description: "Architectural silhouette in premium silk. Signature draped form with asymmetrical hem.",
        image: "",  // Replace with: "path/to/product1.jpg" or a full URL
        icon: "👗"
    },
    {
        id: 2,
        name: "Sculptural Wool Coat",
        category: "dresses",
        price: 3800,
        description: "Oversized wool construction. Deconstructed shoulders with extended hem.",
        image: "",  // Replace with: "path/to/product2.jpg" or a full URL
        icon: "🧥"
    },
    {
        id: 3,
        name: "Minimal Knit Top",
        category: "tops",
        price: 950,
        description: "Fine gauge merino blend. Relaxed fit with subtle geometric detailing.",
        image: "",  // Replace with: "path/to/product3.jpg" or a full URL
        icon: "👕"
    },
    {
        id: 4,
        name: "Noir Tank",
        category: "tops",
        price: 595,
        description: "Pure silk charmeuse. Clean lines with elongated armholes.",
        image: "",  // Replace with: "path/to/product4.jpg" or a full URL
        icon: "🖤"
    },
    {
        id: 5,
        name: "Avant-Garde Trousers",
        category: "bottoms",
        price: 1650,
        description: "Wool blend cropped silhouette. Sculptural pleating at waist.",
        image: "",  // Replace with: "path/to/product5.jpg" or a full URL
        icon: "👔"
    },
    {
        id: 6,
        name: "Wide Leg Darkness",
        category: "bottoms",
        price: 1950,
        description: "Premium cotton twill. Exaggerated proportions with precision tailoring.",
        image: "",  // Replace with: "path/to/product6.jpg" or a full URL
        icon: "⬛"
    },
    {
        id: 7,
        name: "Leather Statement Belt",
        category: "accessories",
        price: 1200,
        description: "Machined leather with gunmetal hardware. Architectural buckle.",
        image: "",  // Replace with: "path/to/product7.jpg" or a full URL
        icon: "⭕"
    },
    {
        id: 8,
        name: "Silken Scarf",
        category: "accessories",
        price: 450,
        description: "100% silk charmeuse. Subtle geometric print in monochrome.",
        image: "",  // Replace with: "path/to/product8.jpg" or a full URL
        icon: "🎀"
    }
];

// Cart Storage
let cart = [];
let currentFilter = 'all';
let currentProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    loadCart();
    initCarousel();
});

// Render Products
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    const filtered = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => openModal(product);
        
        // Display image if available, otherwise fallback to emoji
        let imageHTML = '';
        if (product.image && product.image.trim() !== '') {
            imageHTML = `<img src="${product.image}" alt="${product.name}" class="product-image-img" style="width: 100%; height: 100%; object-fit: cover;">`;
        } else {
            imageHTML = `<div class="product-image">${product.icon}</div>`;
        }
        
        card.innerHTML = `
            ${imageHTML}
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Filter Products
function filterProducts(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderProducts();
}

// Modal Functions
function openModal(product) {
    currentProduct = product;
    
    // Display image if available, otherwise fallback to emoji
    const modalImageDiv = document.getElementById('modalImage');
    if (product.image && product.image.trim() !== '') {
        modalImageDiv.innerHTML = `<img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">`;
    } else {
        modalImageDiv.textContent = product.icon;
    }
    
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = `$${product.price.toLocaleString()}`;
    document.getElementById('quantityInput').value = 1;
    
    document.getElementById('productModal').classList.add('active');
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.getElementById('modalOverlay').classList.remove('active');
    currentProduct = null;
}

// Add to Cart from Modal
function addToCartFromModal() {
    if (!currentProduct) return;
    
    const size = document.getElementById('sizeSelect').value;
    const quantity = parseInt(document.getElementById('quantityInput').value);
    
    addToCart(currentProduct, size, quantity);
    closeModal();
}

// Add to Cart
function addToCart(product, size = 'M', quantity = 1) {
    const existingItem = cart.find(item => 
        item.id === product.id && item.size === size
    );
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            size: size,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartUI();
    
    // Show feedback
    showNotification('Added to cart!');
}

// Remove from Cart
function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveCart();
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--accent);">Your cart is empty</p>';
        cartTotal.textContent = '$0';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size}</p>
                    <p>Qty: ${item.quantity}</p>
                    <p style="font-weight: 600; margin-top: 0.5rem;">$${(item.price * item.quantity).toLocaleString()}</p>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id}, '${item.size}')">Remove</button>
                </div>
            </div>
        `).join('');
        
        // Calculate total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = `$${total.toLocaleString()}`;
    }
}

// Toggle Cart Sidebar
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('rickOwensCart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCart() {
    const saved = localStorage.getItem('rickOwensCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartUI();
    }
}

// Newsletter Signup
function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Simple validation
    if (email) {
        showNotification(`Thank you. Welcome to the darkness, ${email}`);
        event.target.reset();
    }
}

// Handle Contact Form Submission
function handleContactForm(event) {
    event.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    
    // Validation
    if (name && email && message) {
        showNotification('Message sent. We shall respond in the shadows.');
        event.target.reset();
    }
}

// Search Toggle
function toggleSearch() {
    showNotification('Search functionality coming soon');
}

// Menu Toggle
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu) {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    }
}

// Navigation scroll with menu close
function scrollToNavSection(sectionId, event) {
    event.preventDefault();
    
    // Close mobile menu
    const navMenu = document.getElementById('navMenu');
    const hamburger = document.querySelector('.hamburger');
    
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
    
    // Smooth scroll to section
    scrollToSection(sectionId);
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Notification
function showNotification(message) {
    // Create temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--white);
        color: var(--black);
        padding: 1rem 1.5rem;
        border-radius: 0;
        z-index: 5000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations to styles dynamically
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
`;
document.head.appendChild(style);

// Close modals on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
        document.getElementById('productModal').classList.remove('active');
        document.getElementById('modalOverlay').classList.remove('active');
    }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
