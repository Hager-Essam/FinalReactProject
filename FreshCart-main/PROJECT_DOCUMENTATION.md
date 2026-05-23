# FreshCart - Complete Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Features & Implementation](#features--implementation)
5. [Data Flow & State Management](#data-flow--state-management)
6. [API Integration](#api-integration)
7. [Routing Structure](#routing-structure)

---

## 🎯 Project Overview

FreshCart is a modern e-commerce web application for grocery shopping built with React. It provides a complete shopping experience with product browsing, searching, cart management, and checkout functionality.

---

## 🛠️ Technology Stack

### Core Technologies
- **React 19.2.0** - UI library
- **React Router DOM** - Client-side routing
- **Vite 7.2.4** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **DaisyUI 5.5.14** - Tailwind CSS component library

### Additional Libraries
- **Axios 1.13.2** - HTTP client for API requests
- **React Icons 5.5.0** - Icon library
- **React Slick 0.31.0** - Carousel/slider component
- **Slick Carousel 1.8.1** - Carousel styling

### Development Tools
- **ESLint** - Code linting
- **@vitejs/plugin-react** - React support for Vite

---

## 📁 Project Structure

```
FreshCart-main/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/              # Images and SVG files
│   │   ├── freshcart-logo.svg
│   │   ├── grocery-banner-2.jpg
│   │   ├── grocery-banner1.png
│   │   ├── slide-1.jpg
│   │   ├── slider-2.jpg
│   │   └── icons (clock, gift, package, refresh-cw)
│   ├── components/          # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── FeaturedCategory.jsx
│   │   ├── Banners.jsx
│   │   ├── PopularProducts.jsx
│   │   └── LastSection.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Checkout.jsx
│   ├── App.jsx             # Main app component with routing
│   ├── main.jsx            # Entry point
│   ├── App.css
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

---

## 🚀 Features & Implementation

### 1. **Header Component** (`src/components/Header.jsx`)

#### Features:
- **Logo Navigation** - Click logo to return home
- **Live Search** - Real-time product search with dropdown results
- **Wishlist Management** - View and manage favorite products
- **User Authentication** - Sign up and login modals
- **Shopping Cart** - Cart icon with live item count
- **Mobile Responsive** - Collapsible mobile search

#### Implementation Details:

**State Management:**
```javascript
const [wishlistCount, setWishlistCount] = useState(0);
const [cartCount, setCartCount] = useState(0);
const [searchQuery, setSearchQuery] = useState("");
const [searchResults, setSearchResults] = useState([]);
const [showSearchResults, setShowSearchResults] = useState(false);
const [allProducts, setAllProducts] = useState([]);
```

**Live Search Implementation:**
- Fetches all products on component mount
- Uses `useEffect` to filter products as user types
- Displays top 5 matching results in dropdown
- Searches across: title, description, category
- Click outside to close (using `useRef` and event listeners)

**LocalStorage Integration:**
- Reads wishlist and cart from localStorage
- Updates counts in real-time using `storage` event listener
- Persists user data (signup/login)

**Key Functions:**
- `handleSearch()` - Navigate to products page with search query
- `handleProductClick()` - Navigate to product detail page
- `openWishlistModal()` - Display wishlist modal with saved items
- `handleSignUp()` - Save user data to localStorage
- `handleLogin()` - Validate credentials against saved data

---

### 2. **Home Page** (`src/pages/Home.jsx`)

#### Features:
- Hero section with promotional banners
- Featured categories display
- Banner advertisements
- Popular products showcase
- Call-to-action sections

#### Implementation:
```javascript
function Home() {
  return (
    <div>
      <Hero />
      <FeaturedCategory />
      <Banners />
      <PopularProducts />
      <LastSection />
    </div>
  )
}
```

**Component Composition:**
- Combines multiple presentational components
- Each section is independently styled
- Uses React Slick for carousel functionality

---

### 3. **Products Page** (`src/pages/Products.jsx`)

#### Features:
- **Product Grid** - Responsive grid layout (1-5 columns)
- **Advanced Filtering:**
  - Category filter (radio buttons)
  - Price range slider (0-1000)
  - Sort options (price, rating, name)
- **Search Integration** - Displays search results from URL params
- **Product Actions:**
  - Add to cart
  - Add to wishlist
  - Navigate to product detail

#### Implementation Details:

**State Management:**
```javascript
const [products, setProducts] = useState([]);
const [filteredProducts, setFilteredProducts] = useState([]);
const [selectedCategory, setSelectedCategory] = useState('all');
const [sortBy, setSortBy] = useState('default');
const [priceRange, setPriceRange] = useState([0, 1000]);
```

**URL Search Params:**
```javascript
const [searchParams] = useSearchParams();
const searchQuery = searchParams.get('search') || '';
```

**Filtering Logic:**
```javascript
useEffect(() => {
  let result = [...products];
  
  // Filter by search query
  if (searchQuery) {
    result = result.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  // Filter by category
  if (selectedCategory !== 'all') {
    result = result.filter(product => product.category === selectedCategory);
  }
  
  // Filter by price range
  result = result.filter(product => 
    product.price >= priceRange[0] && product.price <= priceRange[1]
  );
  
  // Sort products
  switch (sortBy) {
    case 'price-low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'name':
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
  }
  
  setFilteredProducts(result);
}, [products, selectedCategory, sortBy, priceRange, searchQuery]);
```

**Cart Management:**
```javascript
const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('storage'));
};
```

---

### 4. **Product Detail Page** (`src/pages/ProductDetail.jsx`)

#### Features:
- **Product Information:**
  - Large product image with thumbnail gallery
  - Title, category, price, rating
  - Detailed description
  - Stock availability
  - Product specifications (brand, SKU, weight, warranty, shipping)
- **Interactive Elements:**
  - Image gallery navigation
  - Quantity selector
  - Add to cart button
  - Wishlist toggle
- **Breadcrumb Navigation**
- **Discount Badge** (if applicable)

#### Implementation Details:

**Dynamic Routing:**
```javascript
const { id } = useParams();  // Get product ID from URL
```

**Data Fetching:**
```javascript
useEffect(() => {
  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(data);
      setSelectedImage(0);
      
      // Check if product is in wishlist
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
      setIsInWishlist(wishlist.some(item => item.id === data.id));
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };
  fetchProduct();
}, [id]);
```

**Image Gallery:**
```javascript
const [selectedImage, setSelectedImage] = useState(0);

// Main image display
<img src={product.images[selectedImage] || product.thumbnail} />

// Thumbnail navigation
{product.images.map((img, index) => (
  <img
    key={index}
    src={img}
    onClick={() => setSelectedImage(index)}
    className={selectedImage === index ? 'border-green-600' : ''}
  />
))}
```

**Quantity Management:**
```javascript
const [quantity, setQuantity] = useState(1);

// Increment/Decrement with stock validation
<button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
<button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}>+</button>
```

**Add to Cart with Quantity:**
```javascript
const addToCart = () => {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('storage'));
};
```

---

### 5. **Checkout Page** (`src/pages/Checkout.jsx`)

#### Features:
- **Shopping Cart Display:**
  - Product thumbnails and details
  - Quantity adjustment (+/-)
  - Remove item functionality
  - Real-time price calculations
- **Checkout Form:**
  - Contact Information (First Name, Last Name, Email, Phone)
  - Shipping Address (Street, City, State, ZIP)
  - Payment Information (Card Number, Name, Expiry, CVV)
- **Order Summary:**
  - Subtotal calculation
  - Tax calculation (10%)
  - Free shipping indicator
  - Total amount
- **Empty Cart State** - Friendly message with CTA button

#### Implementation Details:

**Form State Management:**
```javascript
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  cardNumber: '',
  cardName: '',
  expiryDate: '',
  cvv: ''
});

const handleInputChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};
```

**Cart Operations:**
```javascript
// Update quantity
const updateQuantity = (id, newQuantity) => {
  if (newQuantity < 1) return;
  
  const updatedCart = cart.map(item =>
    item.id === id ? { ...item, quantity: newQuantity } : item
  );
  
  setCart(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart));
  window.dispatchEvent(new Event('storage'));
};

// Remove item
const removeFromCart = (id) => {
  const updatedCart = cart.filter(item => item.id !== id);
  setCart(updatedCart);
  localStorage.setItem('cart', JSON.stringify(updatedCart));
  window.dispatchEvent(new Event('storage'));
};
```

**Price Calculations:**
```javascript
const calculateSubtotal = () => {
  return cart.reduce((total, item) => 
    total + (item.price * item.quantity), 0
  ).toFixed(2);
};

const calculateTax = () => {
  return (calculateSubtotal() * 0.1).toFixed(2);
};

const calculateTotal = () => {
  return (parseFloat(calculateSubtotal()) + parseFloat(calculateTax())).toFixed(2);
};
```

**Form Submission:**
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  
  // Validate form
  if (!formData.firstName || !formData.email || !formData.address) {
    alert('Please fill in all required fields');
    return;
  }
  
  // Process order
  alert('Order placed successfully!');
  localStorage.removeItem('cart');
  setCart([]);
  window.dispatchEvent(new Event('storage'));
  navigate('/');
};
```

---

### 6. **Popular Products Component** (`src/components/PopularProducts.jsx`)

#### Features:
- Displays top 10 grocery products
- Product cards with hover effects
- Add to cart functionality
- Wishlist toggle
- "View All" button to navigate to Products page
- Loading state

#### Implementation:
```javascript
useEffect(() => {
  const getProducts = async () => {
    try {
      const { data } = await axios.get(
        "https://dummyjson.com/products/category/groceries"
      );
      setProducts(data.products);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  getProducts();
}, []);
```

**Product Card Features:**
- Thumbnail image with hover scale effect
- Category badge
- Product title (truncated)
- Star rating display
- Price
- Add to cart button
- Wishlist heart icon (filled/outlined)

---

### 7. **Hero Component** (`src/components/Hero.jsx`)

#### Features:
- Promotional banner slider
- Call-to-action buttons
- Responsive design
- Auto-play carousel

#### Implementation:
Uses React Slick for carousel functionality with custom settings.

---

### 8. **Featured Category Component** (`src/components/FeaturedCategory.jsx`)

#### Features:
- Display product categories
- Category icons/images
- Click to filter by category

---

### 9. **Footer Component** (`src/components/Footer.jsx`)

#### Features:
- Company information
- Navigation links
- Social media links
- Newsletter subscription
- Copyright information

---

## 💾 Data Flow & State Management

### LocalStorage Structure

**1. Cart Data:**
```json
{
  "cart": [
    {
      "id": 1,
      "title": "Product Name",
      "price": 9.99,
      "thumbnail": "url",
      "quantity": 2,
      ...otherProductFields
    }
  ]
}
```

**2. Wishlist Data:**
```json
{
  "wishlist": [
    {
      "id": 1,
      "title": "Product Name",
      "price": 9.99,
      "thumbnail": "url",
      ...otherProductFields
    }
  ]
}
```

**3. User Data:**
```json
{
  "user": {
    "username": "John Doe",
    "email": "john@example.com",
    "password": "hashedpassword"
  }
}
```

### State Synchronization

**Cross-Component Communication:**
```javascript
// Update localStorage
localStorage.setItem('cart', JSON.stringify(cart));

// Trigger storage event
window.dispatchEvent(new Event('storage'));

// Listen for changes in other components
window.addEventListener('storage', updateCount);
```

This ensures that when cart/wishlist is updated in one component, all other components (like Header) automatically update their counts.

---

## 🌐 API Integration

### DummyJSON API

**Base URL:** `https://dummyjson.com`

**Endpoints Used:**

1. **Get All Products:**
   ```javascript
   GET https://dummyjson.com/products?limit=100
   ```

2. **Get Products by Category:**
   ```javascript
   GET https://dummyjson.com/products/category/groceries
   ```

3. **Get Single Product:**
   ```javascript
   GET https://dummyjson.com/products/{id}
   ```

**Response Structure:**
```json
{
  "products": [
    {
      "id": 1,
      "title": "Product Name",
      "description": "Product description",
      "price": 9.99,
      "discountPercentage": 10,
      "rating": 4.5,
      "stock": 50,
      "brand": "Brand Name",
      "category": "groceries",
      "thumbnail": "image-url",
      "images": ["image1", "image2"],
      "sku": "SKU123",
      "weight": 100,
      "warrantyInformation": "1 year",
      "shippingInformation": "Ships in 2-3 days"
    }
  ],
  "total": 100,
  "skip": 0,
  "limit": 100
}
```

---

## 🗺️ Routing Structure

### Route Configuration (`src/App.jsx`)

```javascript
<Router>
  <Header />
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/product/:id" element={<ProductDetail />} />
    <Route path="/checkout" element={<Checkout />} />
  </Routes>
  <Footer />
</Router>
```

### Route Details:

| Route | Component | Description | URL Params |
|-------|-----------|-------------|------------|
| `/` | Home | Landing page with hero, categories, popular products | None |
| `/products` | Products | All products with filters and search | `?search=query` |
| `/product/:id` | ProductDetail | Individual product details | `:id` (product ID) |
| `/checkout` | Checkout | Shopping cart and checkout form | None |

### Navigation Methods:

**1. Programmatic Navigation:**
```javascript
const navigate = useNavigate();
navigate('/products');
navigate(`/product/${productId}`);
navigate('/checkout');
```

**2. With Query Parameters:**
```javascript
navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
```

**3. Reading URL Parameters:**
```javascript
// Path params
const { id } = useParams();

// Query params
const [searchParams] = useSearchParams();
const searchQuery = searchParams.get('search');
```

---

## 🎨 Styling Approach

### Tailwind CSS + DaisyUI

**Utility Classes:**
- Responsive design: `md:`, `lg:`, `xl:` prefixes
- Grid layouts: `grid grid-cols-1 md:grid-cols-3`
- Flexbox: `flex items-center justify-between`
- Spacing: `p-4`, `m-6`, `gap-4`
- Colors: `text-green-600`, `bg-white`, `border-gray-200`

**DaisyUI Components:**
- `btn` - Buttons with variants
- `card` - Product cards
- `modal` - Modals for signup/login/wishlist
- `input` - Form inputs
- `select` - Dropdown selects
- `badge` - Category and discount badges
- `loading` - Loading spinner

**Custom Classes:**
- Hover effects: `hover:shadow-lg`, `hover:scale-110`
- Transitions: `transition-all duration-300`
- Custom colors: `bg-[#05AD54]`, `text-[#001E2B]`

---

## 🔧 Key Implementation Patterns

### 1. **Component Reusability**
- Separate presentational and container components
- Props for customization
- Consistent styling patterns

### 2. **State Management**
- Local state with `useState`
- Side effects with `useEffect`
- Refs for DOM manipulation with `useRef`

### 3. **Data Persistence**
- LocalStorage for cart, wishlist, user data
- Event-driven updates across components
- JSON serialization/deserialization

### 4. **Error Handling**
```javascript
try {
  const { data } = await axios.get(url);
  setData(data);
} catch (error) {
  console.error('Error:', error);
  setLoading(false);
}
```

### 5. **Loading States**
```javascript
if (loading) {
  return <div className="loading loading-spinner loading-lg"></div>;
}
```

### 6. **Conditional Rendering**
```javascript
{cart.length === 0 ? (
  <EmptyCartMessage />
) : (
  <CartItems />
)}
```

---

## 📱 Responsive Design

### Breakpoints:
- **Mobile:** Default (< 768px)
- **Tablet:** `md:` (≥ 768px)
- **Desktop:** `lg:` (≥ 1024px)
- **Large Desktop:** `xl:` (≥ 1280px)

### Responsive Features:
- Grid columns adjust: `grid-cols-1 md:grid-cols-3 lg:grid-cols-4`
- Hidden elements: `hidden md:block`
- Mobile search toggle
- Collapsible filters
- Touch-friendly buttons

---

## 🚀 Performance Optimizations

1. **Lazy Loading** - Images load as needed
2. **Memoization** - Prevent unnecessary re-renders
3. **Debouncing** - Search input (implicit through React state)
4. **Pagination** - Limit API results
5. **Code Splitting** - Route-based splitting with React Router

---

## 🔐 Security Considerations

**Current Implementation:**
- Client-side only (no backend)
- LocalStorage for data (not secure for production)
- No actual payment processing
- Basic form validation

**Production Recommendations:**
- Implement backend API
- Use secure authentication (JWT, OAuth)
- Encrypt sensitive data
- Implement proper payment gateway
- Add HTTPS
- Sanitize user inputs
- Add CSRF protection

---

## 🧪 Testing Recommendations

**Unit Tests:**
- Component rendering
- Function logic (calculations, filters)
- State updates

**Integration Tests:**
- User flows (add to cart, checkout)
- API integration
- LocalStorage operations

**E2E Tests:**
- Complete shopping journey
- Search functionality
- Form submissions

---

## 📦 Build & Deployment

### Development:
```bash
npm run dev
```

### Production Build:
```bash
npm run build
```

### Preview Production Build:
```bash
npm run preview
```

### Deployment Options:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

---

## 🎯 Future Enhancements

1. **Backend Integration**
   - User authentication
   - Order management
   - Payment processing

2. **Advanced Features**
   - Product reviews and ratings
   - Order history
   - User profile management
   - Email notifications
   - Real-time inventory updates

3. **UI Improvements**
   - Skeleton loaders
   - Toast notifications
   - Image zoom on hover
   - Product comparison

4. **Performance**
   - Implement React Query for caching
   - Add service workers for offline support
   - Optimize images with WebP format

5. **Analytics**
   - Google Analytics integration
   - User behavior tracking
   - Conversion tracking

---

## 📝 Summary

FreshCart is a fully functional e-commerce application demonstrating modern React development practices. It showcases:

- ✅ Component-based architecture
- ✅ Client-side routing
- ✅ State management
- ✅ API integration
- ✅ LocalStorage persistence
- ✅ Responsive design
- ✅ User interactions (search, filter, cart, wishlist)
- ✅ Form handling
- ✅ Real-time updates

The project serves as an excellent foundation for building production-ready e-commerce applications with additional backend integration and security features.
