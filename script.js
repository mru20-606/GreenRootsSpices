// Product Data
const products = [
    {
        id: 1,
        name: 'Organic Turmeric',
        description: 'Premium organic turmeric powder, rich in curcumin and antioxidants.',
        price: 12.99,
        image: 'https://www.naatigrains.com/image/cache/catalog/naatigrains-products/NG121/pure-turmeric-powder-hand-processed-solar-dried-stone-order-now-grinded-by-naati-grains-1000x1000.jpg'
    },
    {
        id: 2,
        name: 'Organic Cinnamon',
        description: 'Ground cinnamon from Ceylon, sweet and aromatic.',
        price: 9.99,
        image: 'https://zamaorganics.com/cdn/shop/files/Untitleddesign_44_218a679a-974e-4e24-a5fd-3c7fd87f7a69.png?v=1757927818&width=1080'
    },
    {
        id: 3,
        name: 'Organic Black Pepper',
        description: 'Freshly ground black pepper with bold, spicy flavor.',
        price: 8.99,
        image: 'https://shop.wayanadcraft.com/wp-content/uploads/2023/08/Photoroom_20240228_192519.jpeg'
    },
    {
        id: 4,
        name: 'Organic Cumin',
        description: 'Whole cumin seeds, earthy and warm with nutty undertones.',
        price: 7.99,
        image: 'https://www.greendna.in/cdn/shop/products/cumin1_1000x.jpg?v=1561041488'
    },
    {
        id: 5,
        name: 'Organic Cardamom',
        description: 'Green cardamom pods, intensely aromatic and flavorful.',
        price: 15.99,
        image: 'https://www.greendna.in/cdn/shop/products/Cardamom_640x.png?v=1560959843'
    },
    {
        id: 6,
        name: 'Organic Ginger Powder',
        description: 'Pure organic ginger powder, spicy and warming.',
        price: 10.99,
        image: 'https://5.imimg.com/data5/AH/QF/MY-62433408/ginger-powder.jpg'
    },
    {
        id: 7,
        name: 'Organic Paprika',
        description: 'Sweet paprika powder, vibrant red with mild flavor.',
        price: 8.99,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0c6Ii1bTgxxUSqaSgJGeCpEEze0dZlkbmgQ&s'
    },
    {
        id: 8,
        name: 'Organic Coriander',
        description: 'Ground coriander seeds, citrusy and slightly sweet.',
        price: 7.99,
        image: 'https://www.greendna.in/cdn/shop/products/edible-gardening-101-harvesting-coriander-seeds-2-corriander-seeds-leaves-powder_1200x.jpg?v=1561042220'
    },
    {
        id: 9,
        name: 'Organic Cloves',
        description: 'Whole cloves, strong and sweet with warm aroma.',
        price: 11.99,
        image: 'https://shop.wayanadcraft.com/wp-content/uploads/2023/08/Photoroom_20240228_193015.jpeg'
    },
    {
        id: 10,
        name: 'Organic Nutmeg',
        description: 'Whole nutmeg, warm and slightly sweet flavor.',
        price: 13.99,
        image: 'https://insanelygoodrecipes.com/wp-content/uploads/2023/07/Raw_Organic_Nutmeg_with_Powder_in_a_Wooden_Board.jpg'
    },
    {
        id: 11,
        name: 'Organic Star Anise',
        description: 'Whole star anise, licorice-like flavor and aroma.',
        price: 12.99,
        image: 'https://zamaorganics.com/cdn/shop/files/Untitleddesign_90_7381a3bf-f9e0-4664-95e6-15bd87ea1638.png?v=1753176657&width=1080'
    },
    {
        id: 12,
        name: 'Organic Fennel Seeds',
        description: 'Whole fennel seeds, sweet and licorice-like flavor.',
        price: 6.99,
        image: 'https://nuttyyogi.com/cdn/shop/products/FennelSeeds.png?v=1680766914'
    }
];

// Cart State
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartIcon = document.getElementById('cartIcon');
const cartBadge = document.getElementById('cartBadge');
const cartOverlay = document.getElementById('cartOverlay');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartBody = document.getElementById('cartBody');
const cartEmpty = document.getElementById('cartEmpty');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotal = document.getElementById('checkoutTotal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCart();
    renderProducts();
    renderCart();
    setupEventListeners();
});

// Load cart from localStorage
function loadCart() {
    const savedCart = localStorage.getItem('organicSpicesCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('organicSpicesCart', JSON.stringify(cart));
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Check if image is a URL or emoji
    const isImageUrl = product.image.startsWith('http://') || product.image.startsWith('https://');
    const imageContent = isImageUrl 
        ? `<img src="${product.image}" alt="${product.name}" class="product-img">`
        : product.image;
    
    card.innerHTML = `
        <div class="product-image">${imageContent}</div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                Add to Cart
            </button>
        </div>
    `;
    
    const addToCartBtn = card.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => addToCart(product.id));
    
    return card;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    renderCart();
    updateCartBadge();
    showCartNotification('Item added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartBadge();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
        updateCartBadge();
    }
}

// Render Cart
function renderCart() {
    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartItems.classList.remove('active');
        cartFooter.style.display = 'none';
    } else {
        cartEmpty.style.display = 'none';
        cartItems.classList.add('active');
        cartFooter.style.display = 'block';
        
        cartItems.innerHTML = '';
        cart.forEach(item => {
            const cartItem = createCartItem(item);
            cartItems.appendChild(cartItem);
        });
        
        updateCartSubtotal();
    }
}

// Create Cart Item
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    
    // Check if image is a URL or emoji
    const isImageUrl = item.image.startsWith('http://') || item.image.startsWith('https://');
    const imageContent = isImageUrl 
        ? `<img src="${item.image}" alt="${item.name}" class="cart-item-img">`
        : item.image;
    
    cartItem.innerHTML = `
        <div class="cart-item-image">${imageContent}</div>
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)} each</div>
            <div class="cart-item-controls">
                <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn increase" data-id="${item.id}">+</button>
                <button class="remove-item" data-id="${item.id}">Remove</button>
            </div>
        </div>
    `;
    
    const decreaseBtn = cartItem.querySelector('.decrease');
    const increaseBtn = cartItem.querySelector('.increase');
    const removeBtn = cartItem.querySelector('.remove-item');
    
    decreaseBtn.addEventListener('click', () => updateQuantity(item.id, -1));
    increaseBtn.addEventListener('click', () => updateQuantity(item.id, 1));
    removeBtn.addEventListener('click', () => removeFromCart(item.id));
    
    return cartItem;
}

// Update Cart Subtotal
function updateCartSubtotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    checkoutTotal.textContent = `$${subtotal.toFixed(2)}`;
}

// Update Cart Badge
function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
}

// Show Cart Notification
function showCartNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add CSS animations for notification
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

// Setup Event Listeners
function setupEventListeners() {
    // Cart Modal
    cartIcon.addEventListener('click', openCart);
    cartOverlay.addEventListener('click', closeCartModal);
    closeCart.addEventListener('click', closeCartModal);
    
    // Checkout Modal
    checkoutBtn.addEventListener('click', openCheckout);
    checkoutOverlay.addEventListener('click', closeCheckoutModal);
    closeCheckout.addEventListener('click', closeCheckoutModal);
    
    // Checkout Form
    checkoutForm.addEventListener('submit', handleCheckout);
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Open Cart
function openCart() {
    cartOverlay.classList.add('active');
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart Modal
function closeCartModal() {
    cartOverlay.classList.remove('active');
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Open Checkout
function openCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    closeCartModal();
    checkoutOverlay.classList.add('active');
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Checkout Modal
function closeCheckoutModal() {
    checkoutOverlay.classList.remove('active');
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Handle Checkout
function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(checkoutForm);
    const orderData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        zip: formData.get('zip'),
        country: formData.get('country'),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // In a real application, you would send this data to a server
    console.log('Order Data:', orderData);
    
    // Show success message
    alert(`Thank you for your order, ${orderData.name}! Your order total is $${orderData.total.toFixed(2)}. (This is a demo - no actual order was placed.)`);
    
    // Clear cart
    cart = [];
    saveCart();
    renderCart();
    updateCartBadge();
    checkoutForm.reset();
    closeCheckoutModal();
}

// Initialize cart badge on load
updateCartBadge();

