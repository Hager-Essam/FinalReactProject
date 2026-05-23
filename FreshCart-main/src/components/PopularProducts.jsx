import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from 'react-hot-toast';
// import { AiFillStar } from "react-icons/ai";
import { IoAdd } from "react-icons/io5";
import { AiFillStar, AiOutlineHeart, AiFillHeart } from "react-icons/ai";
function PopularProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setIsLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  useEffect(() => {
    const getProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://dummyjson.com/products/category/groceries",
        );
        setProducts(data.products);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setIsLoading(false);
      }
    };
    getProducts();
    const savedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(savedWishlist);
  }, []);
  const toggleWishlist = (product) => {
    let updatedWishlist = [...wishlist];
    const isExist = updatedWishlist.find((fav) => fav.id === product.id);

    if (isExist) {
      updatedWishlist = updatedWishlist.filter((fav) => fav.id !== product.id);
    } else {
      updatedWishlist.push(product);
    }

    setWishlist(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

    window.dispatchEvent(new Event("storage"));
  };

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
    toast.success('Product added to cart!');
  };
  if (loading)
    return <div className="text-center py-10">Loading Products...</div>;
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8 px-3 md:px-10">
        <p className="text-2xl md:text-3xl font-bold font-main text-[#001E2B]">
          Popular Products
        </p>
        <button 
          onClick={() => navigate('/products')}
          className="btn btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
        >
          View All
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-3 md:px-10">
        {products.slice(0, 10).map((item) => (
          <div
            key={item.id}
            className="relative card bg-base-100 border border-gray-200 hover:shadow-lg transition-all duration-300 group rounded-xl overflow-hidden cursor-pointer"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(item);
              }}
              className="absolute top-3 right-3 z-10 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
            >
              {wishlist.some((fav) => fav.id === item.id) ? (
                <AiFillHeart className="text-red-500 text-xl" />
              ) : (
                <AiOutlineHeart className="text-gray-400 text-xl" />
              )}
            </button>
            <figure 
              onClick={() => navigate(`/product/${item.id}`)}
              className="px-4 pt-4 h-48"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform"
              />
            </figure>

            <div className="card-body p-4">
              <span className="text-xs text-gray-400 uppercase">
                {item.category}
              </span>

              <h2 
                onClick={() => navigate(`/product/${item.id}`)}
                className="card-title text-sm font-bold h-10 overflow-hidden hover:text-green-600 transition-colors"
              >
                {item.title}
              </h2>

              <div className="flex items-center gap-1 text-yellow-400 text-sm my-1">
                <AiFillStar />
                <span className="text-gray-500 text-xs">({item.rating})</span>
              </div>

              <div className="flex items-center justify-between mt-3">
                <p className="font-bold text-[#001E2B]">${item.price}</p>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item);
                  }}
                  className="btn btn-primary btn-sm bg-[#05AD54] border-none hover:bg-[#001E2B] text-white"
                >
                  <IoAdd size={20} /> Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularProducts;
