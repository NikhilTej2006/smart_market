# Smart Shoppers - HTML/CSS/JS Version

This is a complete conversion of the React application to pure HTML, CSS, and JavaScript. All functionality has been preserved and the design matches the original Figma design.

## Files Structure

- `index.html` - Main HTML file containing all pages and structure
- `styles.css` - Complete CSS stylesheet with all design styles
- `app.js` - JavaScript file with all application logic and functionality
- `data.js` - Mock data for products, sales, inventory, etc.

## How to Use

1. **Open the Application**
   - Simply open `index.html` in a modern web browser
   - No build process or server required - it works directly!

2. **Features Available**
   - **Landing Page**: Welcome page with features and hero section
   - **Customer Dashboard**: Main shopping interface with quick actions
   - **Product Browsing**: Browse products with filters and search
   - **Cart & Billing**: View cart, update quantities, and checkout
   - **Admin Dashboard**: Analytics, charts, and inventory management

3. **Navigation**
   - Click "Start Shopping" to go to Customer Dashboard
   - Click "Admin Login" to access Admin Dashboard
   - Use back buttons to navigate between pages
   - Cart icon shows item count and navigates to cart

## Features

### Customer Features
- ✅ Browse products with category and price filters
- ✅ Search products by name
- ✅ Add items to cart
- ✅ Update cart quantities
- ✅ Remove items from cart
- ✅ View order summary with tax and discounts
- ✅ Generate receipt after checkout
- ✅ Responsive design for mobile and desktop

### Admin Features
- ✅ View sales KPIs and metrics
- ✅ Interactive charts (Revenue, Products, Categories)
- ✅ Inventory management table
- ✅ Low stock alerts
- ✅ Reorder functionality

## Browser Compatibility

Works best in modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- Images are loaded from Unsplash placeholder service
- All data is stored in browser memory (refreshing will reset cart)
- Charts are rendered using HTML5 Canvas
- Toast notifications appear for user actions
- All animations and transitions are CSS-based

## Customization

- **Colors**: Modify CSS variables in `styles.css` (`:root` section)
- **Products**: Edit `mockProducts` array in `data.js`
- **Styling**: All styles are in `styles.css` - easy to customize
- **Functionality**: All JavaScript logic is in `app.js`

## Design Features

- Modern, clean UI matching Figma design
- Smooth animations and transitions
- Responsive grid layouts
- Professional color scheme
- Accessible button states and hover effects
- Mobile-friendly navigation

Enjoy your shopping experience! 🛒
