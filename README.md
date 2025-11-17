# Organic Spices & Herbs E-commerce Website

A modern, minimalist single-page e-commerce website for organic spices and herbs built with HTML, CSS, and JavaScript.

## Features

- **Product Catalog**: Browse through 12 premium organic spices and herbs
- **Shopping Cart**: Full shopping cart functionality with add, remove, and quantity controls
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Local Storage**: Cart persists across browser sessions
- **Modern UI**: Clean, minimalist design with smooth animations
- **Checkout Form**: Complete checkout process with form validation

## Technologies Used

- HTML5
- CSS3 (with CSS Variables and Flexbox/Grid)
- Vanilla JavaScript (ES6+)
- Local Storage API

## Getting Started

### Prerequisites

No prerequisites needed! This is a static website that runs entirely in the browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The website is ready to use.

### File Structure

```
organic-spices-website/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # Shopping cart logic and interactivity
└── README.md          # Project documentation
```

## Usage

### Adding Products to Cart

1. Browse the products section
2. Click "Add to Cart" on any product
3. The cart icon in the header will show the number of items

### Managing Cart

1. Click the cart icon in the header to open the cart sidebar
2. Use the +/- buttons to adjust quantities
3. Click "Remove" to remove items from the cart
4. View the subtotal at the bottom of the cart

### Checkout

1. Add items to your cart
2. Click "Checkout" in the cart sidebar
3. Fill out the checkout form
4. Submit to complete your order (demo only - no actual order is placed)

## Features in Detail

### Shopping Cart

- Add products to cart
- Update quantities
- Remove items
- Automatic subtotal calculation
- Cart persists in browser localStorage

### Responsive Design

- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly interface
- Optimized for all screen sizes

### Design Elements

- Modern minimalist aesthetic
- Earth-tone color scheme (greens, browns)
- Smooth transitions and hover effects
- Clean typography using Inter font
- Generous white space

## Browser Support

This website works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Adding Products

Edit the `products` array in `script.js`:

```javascript
const products = [
    {
        id: 1,
        name: 'Your Product Name',
        description: 'Product description',
        price: 12.99,
        image: '🌿'
    },
    // Add more products...
];
```

### Changing Colors

Modify the CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2d5016;
    --secondary-color: #5a8a3a;
    --accent-color: #8fb86a;
    /* ... */
}
```

## Future Enhancements

Potential features that could be added:
- Product search and filtering
- Product categories
- Product detail pages
- User authentication
- Payment gateway integration
- Order history
- Product reviews
- Image gallery

## License

This project is open source and available for personal and commercial use.

## Contact

For questions or suggestions, please reach out through the contact section on the website.

---

Built with ❤️ for organic spice lovers

