import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { AiFillStar, AiOutlineHeart, AiFillHeart } from 'react-icons/ai';
import { IoAdd } from 'react-icons/io5';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isInWishlist, setIsInWishlist] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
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
  }, [id]);

  const toggleWishlist = () => {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (isInWishlist) {
      wishlist = wishlist.filter(item => item.id !== product.id);
    } else {
      wishlist.push(product);
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    setIsInWishlist(!isInWishlist);
    window.dispatchEvent(new Event('storage'));
  };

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
    toast.success('Product added to cart!');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="loading loading-spinner loading-lg text-green-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">Product not found</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary mt-4">
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-10 py-10">
      {/* Breadcrumb */}
      <div className="text-sm breadcrumbs mb-6">
        <ul>
          <li><a onClick={() => navigate('/')} className="cursor-pointer hover:text-green-600">Home</a></li>
          <li><a onClick={() => navigate('/products')} className="cursor-pointer hover:text-green-600">Products</a></li>
          <li className="text-green-600">{product.title}</li>
        </ul>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product Images */}
        <div>
          <div className="bg-gray-50 rounded-xl p-8 mb-4">
            <img
              src={product.images[selectedImage] || product.thumbnail}
              alt={product.title}
              className="w-full h-96 object-contain"
            />
          </div>
          
          {/* Thumbnail Gallery */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.title} ${index + 1}`}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 object-contain bg-gray-50 rounded-lg cursor-pointer border-2 transition-all ${
                    selectedImage === index ? 'border-green-600' : 'border-transparent hover:border-gray-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <span className="badge badge-outline text-green-600 border-green-600 mb-3">
            {product.category}
          </span>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <AiFillStar key={i} className={i < Math.floor(product.rating) ? '' : 'text-gray-300'} />
              ))}
            </div>
            <span className="text-gray-600">({product.rating} rating)</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <p className="text-4xl font-bold text-green-600">${product.price}</p>
            {product.discountPercentage > 0 && (
              <span className="badge badge-error text-white">
                {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          {/* Stock Status */}
          <div className="mb-6">
            <span className={`badge ${product.stock > 0 ? 'badge-success' : 'badge-error'} text-white`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="font-semibold">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-gray-100 transition-colors"
              >
                -
              </button>
              <span className="px-6 py-2 border-x border-gray-300">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="px-4 py-2 hover:bg-gray-100 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={addToCart}
              disabled={product.stock === 0}
              className="btn bg-green-600 hover:bg-green-700 text-white border-none flex-1 disabled:bg-gray-300"
            >
              <IoAdd size={20} /> Add to Cart
            </button>
            <button
              onClick={toggleWishlist}
              className="btn btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
            >
              {isInWishlist ? <AiFillHeart size={24} /> : <AiOutlineHeart size={24} />}
            </button>
          </div>

          {/* Product Details */}
          <div className="border-t pt-6">
            <h3 className="font-bold text-xl mb-4">Product Details</h3>
            <div className="space-y-2 text-gray-600">
              <p><span className="font-semibold">Brand:</span> {product.brand || 'Generic'}</p>
              <p><span className="font-semibold">SKU:</span> {product.sku || 'N/A'}</p>
              <p><span className="font-semibold">Weight:</span> {product.weight || 'N/A'} g</p>
              <p><span className="font-semibold">Warranty:</span> {product.warrantyInformation || 'N/A'}</p>
              <p><span className="font-semibold">Shipping:</span> {product.shippingInformation || 'Standard shipping'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
