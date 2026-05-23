import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from 'react-hot-toast';
import logo from "../assets/freshcart-logo.svg";

function Header() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [favItems, setFavItems] = useState([]);
  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const removeItem = (id) => {
  const updated = favItems.filter(item => item.id !== id);
  setFavItems(updated);
  localStorage.setItem("wishlist", JSON.stringify(updated));
  
  setWishlistCount(updated.length);
    window.dispatchEvent(new Event("storage"));
};
  const openWishlistModal = () => {
    const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
    setFavItems(saved);
    document.getElementById("wishlist_modal").showModal();
  };
  useEffect(() => {
    const updateCount = () => {
      const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
      setWishlistCount(savedWishlist.length);
      
      const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
      const totalItems = savedCart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    };

    updateCount();

    window.addEventListener("storage", updateCount);

    return () => window.removeEventListener("storage", updateCount);
  }, []);

  // Fetch all products for search
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('https://dummyjson.com/products?limit=100');
        setAllProducts(data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  // Handle live search
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5); // Limit to 5 results
      
      setSearchResults(filtered);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  }, [searchQuery, allProducts]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchResults(false);
      }
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(event.target)) {
        setShowMobileSearch(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearchResults(false);
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    setSearchQuery("");
    setShowSearchResults(false);
    setShowMobileSearch(false);
  };

  const handleViewAllResults = () => {
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearchResults(false);
      setShowMobileSearch(false);
    }
  };
  const handleSignUp = (e) => {
    e.preventDefault();
    const fotmdata = new FormData(e.target);
    const data = Object.fromEntries(fotmdata.entries());
    
    // Validation
    const errors = [];
    
    // Name validation
    if (!data.username || data.username.trim().length < 2) {
      errors.push("Name must be at least 2 characters long");
    }
    if (data.username && !/^[a-zA-Z\s]+$/.test(data.username)) {
      errors.push("Name can only contain letters and spaces");
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      errors.push("Please enter a valid email address");
    }
    
    // Password validation
    if (!data.password || data.password.length < 8) {
      errors.push("Password must be at least 8 characters long");
    }
    if (data.password && !/(?=.*[a-z])/.test(data.password)) {
      errors.push("Password must contain at least one lowercase letter");
    }
    if (data.password && !/(?=.*[A-Z])/.test(data.password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    if (data.password && !/(?=.*\d)/.test(data.password)) {
      errors.push("Password must contain at least one number");
    }
    
    // Check if email already exists
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === data.email) {
      errors.push("An account with this email already exists");
    }
    
    // Display errors or proceed
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error));
      return;
    }
    
    localStorage.setItem("user", JSON.stringify(data));
    toast.success(`Welcome, ${data.username}!`);
    document.getElementById("signup_modal").close();
    e.target.reset();
  };
  const handleLogin = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const loginData = Object.fromEntries(formData.entries());

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      loginData.email === savedUser.email &&
      loginData.password === savedUser.password
    ) {
      toast.success(`Welcome back, ${savedUser.username}!`);
      document.getElementById("login_modal").close();
    } else {
      toast.error("Invalid Email or Password! Please try again.");
    }
  };
  return (
    <header className="container mx-auto px-4 md:px-10 py-5">
      <div className="grid grid-cols-12 items-center w-full">
        <div className="col-span-6 md:col-span-3">
          <img 
            src={logo} 
            className="w-40 md:w-48 cursor-pointer" 
            alt="logo"
            onClick={() => navigate('/')}
          />
        </div>

        <div className="hidden md:block md:col-span-6 px-4">
          <div ref={searchRef} className="relative">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
                placeholder="Search for products"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-600 focus:shadow-md focus:shadow-emerald-900/50"
              />
              <button type="submit" className="absolute right-3 top-3 text-gray-400 hover:text-green-600">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>

            {/* Live Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product.id)}
                    className="flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 transition-colors"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-16 h-16 object-contain bg-gray-50 rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-gray-800 hover:text-green-600">
                        {product.title}
                      </h4>
                      <p className="text-xs text-gray-500 uppercase">{product.category}</p>
                      <p className="text-green-600 font-bold mt-1">${product.price}</p>
                    </div>
                  </div>
                ))}
                
                {/* View All Results Button */}
                <button
                  onClick={handleViewAllResults}
                  className="w-full p-3 text-center text-green-600 font-semibold hover:bg-green-50 transition-colors"
                >
                  View All Results ({allProducts.filter(p => 
                    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchQuery.toLowerCase())
                  ).length})
                </button>
              </div>
            )}

            {/* No Results Message */}
            {showSearchResults && searchQuery.trim() && searchResults.length === 0 && (
              <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-50 p-6 text-center">
                <i className="fa-solid fa-search text-4xl text-gray-300 mb-2"></i>
                <p className="text-gray-500">No products found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4 md:gap-6">
          {/* Mobile Search Icon */}
          <button
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            className="md:hidden hover:text-green-600 transition-colors"
          >
            <i className="fa-solid fa-magnifying-glass text-2xl"></i>
          </button>

          <div
            onClick={openWishlistModal}
            className="relative cursor-pointer hover:text-green-600 transition-colors"
          >
            <i className="fa-regular fa-heart text-2xl"></i>
            <span className="absolute -top-1 -right-2 bg-green-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {wishlistCount}
            </span>
          </div>
          <button
            onClick={() => document.getElementById("signup_modal").showModal()}
            className="hover:text-green-500 transition-colors"
          >
            <i className="fa-regular fa-user text-2xl cursor-pointer hover:text-green-600"></i>
          </button>

          <div 
            onClick={() => navigate('/checkout')}
            className="relative cursor-pointer hover:text-green-600 transition-colors"
          >
            <i className="fa-solid fa-bag-shopping text-2xl"></i>
            <span className="absolute -top-1 -right-2 bg-green-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {showMobileSearch && (
        <div ref={mobileSearchRef} className="md:hidden mt-4">
          <div className="relative">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-600 focus:shadow-md focus:shadow-emerald-900/50"
                autoFocus
              />
              <button type="submit" className="absolute right-3 top-3 text-gray-400 hover:text-green-600">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </form>

            {/* Mobile Search Results */}
            {searchResults.length > 0 && searchQuery.trim() && (
              <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product.id)}
                    className="flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 transition-colors"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-16 h-16 object-contain bg-gray-50 rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-gray-800">
                        {product.title}
                      </h4>
                      <p className="text-xs text-gray-500 uppercase">{product.category}</p>
                      <p className="text-green-600 font-bold mt-1">${product.price}</p>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={handleViewAllResults}
                  className="w-full p-3 text-center text-green-600 font-semibold hover:bg-green-50 transition-colors"
                >
                  View All Results
                </button>
              </div>
            )}

            {/* No Results - Mobile */}
            {searchQuery.trim() && searchResults.length === 0 && (
              <div className="absolute top-full mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-50 p-6 text-center">
                <i className="fa-solid fa-search text-4xl text-gray-300 mb-2"></i>
                <p className="text-gray-500">No products found</p>
              </div>
            )}
          </div>
        </div>
      )}
      <dialog id="signup_modal" className="modal">
        <div className="modal-box shadow-2xl border-t-4 border-green-500">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <h3 className="font-bold text-3xl font-main ">Sign Up</h3>
          <form onSubmit={handleSignUp}>
            <div className="mt-5">
              <p>Name</p>
              <input
                required
                name="username"
                type="text"
                placeholder="Enter Your Name"
                className="input input-bordered w-full focus:border-green-500 outline-none mt-2 hover:shadow-sm transition-shadow shadow-green-500"
              />
            </div>
            <div className="mt-5">
              <p>Email</p>
              <input
                required
                name="email"
                type="email"
                placeholder="Enter Your Email Address"
                className="input input-bordered w-full focus:border-green-500 outline-none mt-2 hover:shadow-sm transition-shadow shadow-green-500"
              />
            </div>
            <div className="mt-5">
              <p>Password</p>
              <input
                required
                name="password"
                type="password"
                placeholder="Enter Password"
                className="input input-bordered w-full focus:border-green-500 outline-none mt-2 hover:shadow-sm transition-shadow shadow-green-500"
              />
              <p className="text-gray-400 mt-5">
                By Signup, you agree to our{" "}
                <span className="text-green-600">Terms of Service</span> &{" "}
                <span className="text-green-600">Privacy Policy</span>
              </p>
              <button
                type="submit"
                className=" mt-5  bg-green-600 btn text-white p-5 rounded-xl"
              >
                SignUp
              </button>
            </div>
          </form>
          <div className="flex items-center justify-center">
            <p className="text-gray-400">
              Already have an account?
              <button
                onClick={() => {
                  document.getElementById("signup_modal").close();
                  document.getElementById("login_modal").showModal();
                }}
                className="text-green-600 font-bold ml-1 hover:underline"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>
      </dialog>
      <dialog id="login_modal" className="modal">
        <div className="modal-box shadow-2xl border-t-4 border-green-500">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <h3 className="font-bold text-3xl mb-6">Log In</h3>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <p className="text-sm font-semibold">Email</p>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full mt-1"
                required
              />
            </div>
            <div>
              <p className="text-sm font-semibold">Password</p>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                className="input input-bordered w-full mt-1"
                required
              />
            </div>

            <button
              type="submit"
              className="btn bg-green-600 hover:bg-green-700 text-white border-none w-full mt-2"
            >
              Log In
            </button>
          </form>
        </div>
      </dialog>
      <dialog id="wishlist_modal" className="modal">
        <div className="modal-box w-11/12 max-w-md">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>

          <h3 className="font-bold text-2xl mb-4 font-main text-green-600">
            My Wishlist
          </h3>

          <div className="flex flex-col gap-4 max-h-96 overflow-y-auto p-2">
            {favItems.length > 0 ? (
              favItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b pb-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-gray-100 rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm truncate w-40">
                      {item.title}
                    </h4>
                    <p className="text-green-600 font-bold">${item.price}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="btn btn-xs btn-error btn-outline"
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-400">
                <i className="fa-regular fa-heart text-4xl mb-2 block"></i>
                Your wishlist is empty!
              </div>
            )}
          </div>
        </div>
      </dialog>
    </header>
  );
}

export default Header;
