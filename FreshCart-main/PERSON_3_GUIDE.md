# Person 3: Product Details & Wishlist - Presentation Guide

## 🎯 Your Responsibility
Explain individual product pages and wishlist functionality across the app.

---

## 📋 What You'll Cover (8-10 minutes)

### 1. Product Detail Page (4 minutes)
### 2. Wishlist System (3 minutes)
### 3. LocalStorage & Events (2 minutes)

---

## 🗂️ Files You Need to Know

```
FreshCart-main/src/
├── pages/
│   └── ProductDetail.jsx    ← Main file
└── components/
    ├── Header.jsx           ← Wishlist modal & count
    ├── Products.jsx         ← Wishlist on product cards
    └── PopularProducts.jsx  ← Wishlist on home
```

---

## 🎤 Presentation Script

### **Opening (30 seconds)**
"Thanks [Person 2]! Now when users find a product they like, they can click it to see full details. Let me show you the product detail page and how wishlist works throughout the app."

[Navigate to a product detail page]

---

### **Part 1: Product Detail Page (4 minutes)**

**Demo first:**
1. Show product detail page
2. Click through image gallery
3. Change quantity
4. Add to wishlist
5. Add to cart

**Show ProductDetail.jsx - Getting Product ID:**
```javascript
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();  // Get ID from URL
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isInWishlist, setIsInWishlist] = useState(false);
```

**Explain:**
"When users click a product, they go to /product/123. We use useParams to get that ID from the URL."

**Fetching Product Data:**
```javascript
useEffect(() => {
  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(
        `https://dummyjson.com/products/${id}`
      );
      setProduct(data);
      setSelectedImage(0);
      setLoading(false);
      
      // Check if product is in wishlist
      const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
      setIsInWishlist(wishlist.some(item => item.id === data.id));
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  };
  
  fetchProduct();
}, [id]);  // Re-fetch if ID changes
```

**Explain:**
"We fetch the product data when the component loads. We also check if it's already in the wishlist."

**Loading State:**
```javascript
if (loading) {
  return (
    <div className="text-center py-20">
      <div className="loading loading-spinner loading-lg"></div>
    </div>
  );
}
```

**Image Gallery:**
```javascript
// State for selected image
const [selectedImage, setSelectedImage] = useState(0);

// Main image display
<div className="bg-gray-50 rounded-xl p-8">
  <img
    src={product.images[selectedImage] || product.thumbnail}
    alt={product.title}
    className="w-full h-96 object-contain"
  />
</div>

// Thumbnail gallery
<div className="flex gap-3 overflow-x-auto">
  {product.images.map((img, index) => (
    <img
      key={index}
      src={img}
      alt={`${product.title} ${index + 1}`}
      onClick={() => setSelectedImage(index)}
      className={`w-20 h-20 object-contain rounded-lg cursor-pointer border-2 ${
        selectedImage === index 
          ? 'border-green-600'  // Selected
          : 'border-transparent hover:border-gray-300'  // Not selected
      }`}
    />
  ))}
</div>
```

**Demo:**
[Click through thumbnails to show image changing]

**Explain:**
"We store which image is selected in state. When you click a thumbnail, we update selectedImage, and the main image changes. The selected thumbnail has a green border."

**Quantity Selector:**
```javascript
const [quantity, setQuantity] = useState(1);

// Decrement button
<button
  onClick={() => setQuantity(Math.max(1, quantity - 1))}
  className="px-4 py-2"
>
  -
</button>

// Display
<span className="px-6 py-2">{quantity}</span>

// Increment button (with stock validation)
<button
  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
  className="px-4 py-2"
>
  +
</button>
```

**Explain:**
"The quantity selector has validation:
- Can't go below 1 (Math.max)
- Can't exceed stock (Math.min)

So if stock is 5, you can't add 6 to cart."

**Product Information Display:**
```javascript
<div>
  {/* Category Badge */}
  <span className="badge badge-outline text-green-600">
    {product.category}
  </span>
  
  {/* Title */}
  <h1 className="text-4xl font-bold">{product.title}</h1>
  
  {/* Rating */}
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <AiFillStar 
        key={i}
        className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
      />
    ))}
    <span>({product.rating} rating)</span>
  </div>
  
  {/* Price & Discount */}
  <div className="flex items-center gap-4">
    <p className="text-4xl font-bold text-green-600">
      ${product.price}
    </p>
    {product.discountPercentage > 0 && (
      <span className="badge badge-error">
        {product.discountPercentage}% OFF
      </span>
    )}
  </div>
  
  {/* Description */}
  <p className="text-gray-600">{product.description}</p>
  
  {/* Stock Status */}
  <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-error'}`}>
    {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
  </span>
</div>
```

**Product Specifications:**
```javascript
<div className="border-t pt-6">
  <h3 className="font-bold text-xl mb-4">Product Details</h3>
  <div className="space-y-2">
    <p><span className="font-semibold">Brand:</span> {product.brand || 'Generic'}</p>
    <p><span className="font-semibold">SKU:</span> {product.sku || 'N/A'}</p>
    <p><span className="font-semibold">Weight:</span> {product.weight || 'N/A'} g</p>
    <p><span className="font-semibold">Warranty:</span> {product.warrantyInformation || 'N/A'}</p>
    <p><span className="font-semibold">Shipping:</span> {product.shippingInformation || 'Standard'}</p>
  </div>
</div>
```

**Breadcrumb Navigation:**
```javascript
<div className="breadcrumbs text-sm mb-6">
  <ul>
    <li>
      <a onClick={() => navigate('/')} className="cursor-pointer">
        Home
      </a>
    </li>
    <li>
      <a onClick={() => navigate('/products')} className="cursor-pointer">
        Products
      </a>
    </li>
    <li className="text-green-600">{product.title}</li>
  </ul>
</div>
```

---

### **Part 2: Wishlist System (3 minutes)**

**Explain the concept:**
"Wishlist lets users save products they like. It works across the entire app - you can add from home page, products page, or detail page. Let me show you."

**Demo:**
1. Add product to wishlist from detail page
2. Go to home page, show heart is filled
3. Open wishlist modal from header
4. Remove item from wishlist

**Wishlist Toggle Function:**
```javascript
const toggleWishlist = () => {
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
  
  if (isInWishlist) {
    // Remove from wishlist
    wishlist = wishlist.filter(item => item.id !== product.id);
  } else {
    // Add to wishlist
    wishlist.push(product);
  }
  
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  setIsInWishlist(!isInWishlist);
  window.dispatchEvent(new Event('storage'));
};
```

**Explain:**
"This function:
1. Gets current wishlist from localStorage
2. Checks if product is already in wishlist
3. Either adds or removes it
4. Saves back to localStorage
5. Updates local state
6. Dispatches storage event (I'll explain this soon)"

**Wishlist Button:**
```javascript
<button
  onClick={toggleWishlist}
  className="btn btn-outline border-green-600"
>
  {isInWishlist ? (
    <AiFillHeart size={24} className="text-red-500" />  // Filled heart
  ) : (
    <AiOutlineHeart size={24} />  // Outlined heart
  )}
</button>
```

**Wishlist on Product Cards:**
```javascript
// In Products.jsx, PopularProducts.jsx
<button
  onClick={(e) => {
    e.stopPropagation();  // Don't navigate to detail page
    toggleWishlist(product);
  }}
  className="absolute top-3 right-3 z-10"
>
  {wishlist.some(fav => fav.id === product.id) ? (
    <AiFillHeart className="text-red-500 text-xl" />
  ) : (
    <AiOutlineHeart className="text-gray-400 text-xl" />
  )}
</button>
```

**Explain:**
"On product cards, the heart icon is positioned absolutely in the top-right corner. We use e.stopPropagation() so clicking the heart doesn't navigate to the detail page."

**Wishlist Modal in Header:**
```javascript
// In Header.jsx
const [favItems, setFavItems] = useState([]);

const openWishlistModal = () => {
  const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
  setFavItems(saved);
  document.getElementById("wishlist_modal").showModal();
};

// Modal
<dialog id="wishlist_modal" className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-2xl">My Wishlist</h3>
    
    {favItems.length > 0 ? (
      favItems.map((item) => (
        <div key={item.id} className="flex items-center gap-4">
          <img src={item.thumbnail} className="w-16 h-16" />
          <div>
            <h4>{item.title}</h4>
            <p className="text-green-600">${item.price}</p>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="btn btn-xs btn-error"
          >
            Remove
          </button>
        </div>
      ))
    ) : (
      <div className="text-center py-10">
        <i className="fa-regular fa-heart text-4xl text-gray-300"></i>
        <p>Your wishlist is empty!</p>
      </div>
    )}
  </div>
</dialog>
```

**Wishlist Count Badge:**
```javascript
// In Header.jsx
const [wishlistCount, setWishlistCount] = useState(0);

useEffect(() => {
  const updateCount = () => {
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlistCount(savedWishlist.length);
  };
  
  updateCount();  // Initial count
  
  window.addEventListener("storage", updateCount);
  return () => window.removeEventListener("storage", updateCount);
}, []);

// Display
<div className="relative cursor-pointer" onClick={openWishlistModal}>
  <i className="fa-regular fa-heart text-2xl"></i>
  <span className="absolute -top-1 -right-2 bg-green-600 text-white rounded-full">
    {wishlistCount}
  </span>
</div>
```

---

### **Part 3: LocalStorage & Events (2 minutes)**

**Explain LocalStorage:**
"LocalStorage is browser storage that persists even after closing the browser. It's perfect for wishlist and cart."

**Data Structure:**
```javascript
// Wishlist in localStorage
localStorage.setItem('wishlist', JSON.stringify([
  {
    id: 1,
    title: "Product Name",
    price: 9.99,
    thumbnail: "url",
    category: "groceries",
    rating: 4.5,
    // ... all product fields
  }
]));

// Reading
const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Updating
wishlist.push(newProduct);
localStorage.setItem('wishlist', JSON.stringify(wishlist));
```

**The Event System:**
"Here's the clever part - how do we update the count in the header when someone adds to wishlist on a different page?"

**Show the flow:**
```javascript
// 1. Product Detail Page - Add to wishlist
localStorage.setItem('wishlist', JSON.stringify(wishlist));
window.dispatchEvent(new Event('storage'));  // ← Trigger event

// 2. Header Component - Listen for event
useEffect(() => {
  const updateCount = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlistCount(wishlist.length);  // ← Update count
  };
  
  window.addEventListener('storage', updateCount);  // ← Listen
  return () => window.removeEventListener('storage', updateCount);
}, []);
```

**Diagram on board:**
```
Product Detail Page          Header Component
      |                            |
      | Add to wishlist            | Listening for
      |                            | storage events
      |                            |
      |---> storage event -------->|
      |                            |
      |                            | Update count
      |                            | (3 items)
```

**Explain:**
"This is event-driven architecture:
1. When wishlist changes, we dispatch a 'storage' event
2. Header listens for this event
3. When it hears it, it re-reads localStorage and updates the count
4. All components stay in sync automatically!"

**Cleanup:**
```javascript
return () => window.removeEventListener('storage', updateCount);
```

**Explain:**
"We clean up the event listener when the component unmounts to prevent memory leaks."

---

## 🎯 Key Points to Emphasize

1. ✅ **Dynamic Routing** - useParams to get product ID
2. ✅ **Image Gallery** - Interactive thumbnail navigation
3. ✅ **Stock Validation** - Can't exceed available stock
4. ✅ **Wishlist Everywhere** - Works across all pages
5. ✅ **Event-Driven** - Real-time updates via storage events
6. ✅ **LocalStorage** - Persistent data

---

## 💬 Expected Questions & Answers

**Q: What if the product ID doesn't exist?**
A: "The API returns an error, we catch it, and show 'Product not found' message with a button to go home."

**Q: Why store the entire product in wishlist, not just the ID?**
A: "So we can display product info in the wishlist modal without making API calls. Trade-off: more storage vs fewer API calls."

**Q: What if localStorage is full?**
A: "Unlikely with our data size, but in production you'd handle the QuotaExceededError and maybe limit wishlist size."

**Q: Why use custom storage event instead of React Context?**
A: "Storage events work across browser tabs too! If you open the site in two tabs, both stay in sync."

**Q: Can wishlist be shared across devices?**
A: "Not with localStorage - it's per-browser. For that, you'd need a backend to store wishlist per user account."

---

## 🎬 Demo Checklist

Before presenting:
- [ ] Have a product detail page open
- [ ] Test image gallery
- [ ] Test quantity selector
- [ ] Add to wishlist from detail page
- [ ] Show wishlist on other pages
- [ ] Open wishlist modal
- [ ] Show localStorage in DevTools
- [ ] Test remove from wishlist

---

## 📊 Visual Aids to Prepare

### 1. Component Communication Diagram
```
ProductDetail ----storage event----> Header
    |                                  |
    |                                  |
Products ------storage event----> Updates count
    |                                  |
    |                                  |
PopularProducts -storage event--> Shows (3)
```

### 2. LocalStorage Structure
```json
{
  "wishlist": [
    {
      "id": 1,
      "title": "Milk",
      "price": 3.99,
      "thumbnail": "url",
      ...
    }
  ]
}
```

---

## ⏱️ Time Management

- **0:00-0:30** - Introduction & demo
- **0:30-4:30** - Product detail page features
- **4:30-7:30** - Wishlist system
- **7:30-9:30** - LocalStorage & events
- **9:30-10:00** - Q&A

---

## 🎯 Closing Statement

"To summarize:
1. Product detail page shows full product info with image gallery
2. Quantity selector validates against stock
3. Wishlist works across the entire app
4. We use localStorage for persistence
5. Storage events keep all components in sync
6. Users can manage their wishlist from the header modal

Once users find products they like, they can add them to cart. [Person 4] will now explain the shopping cart and checkout process."

---

## 🔗 Handoff to Person 4

"As you saw, there's an 'Add to Cart' button on the product detail page. [Person 4] will show you how the cart system works and how users complete their purchase."

---

## 📝 Quick Reference

### Technologies:
- React Hooks (useState, useEffect, useParams, useNavigate)
- Axios
- LocalStorage API
- Custom Events
- React Icons

### Key Concepts:
- Dynamic routing
- Image gallery state
- Form validation (quantity)
- LocalStorage CRUD
- Event-driven updates
- Cross-component communication

### Files:
- ProductDetail.jsx
- Header.jsx (wishlist modal)
- Products.jsx (wishlist on cards)
- PopularProducts.jsx (wishlist on cards)

---

Good luck! 🚀
