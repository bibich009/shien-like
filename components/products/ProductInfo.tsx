'use client';

import { useState } from 'react';
import { Star, Heart, Share2, Truck, RotateCcw, Shield } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { useCartStore, useWishlistStore } from '@/lib/store';
import toast from 'react-hot-toast';

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);

  const addToCart = useCartStore(state => state.addItem);
  const { isInWishlist, toggleItem } = useWishlistStore();

  const discount = calculateDiscount(product.price, product.originalPrice || 0);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    toast.success('Added to cart!');
  };

  const handleToggleWishlist = () => {
    toggleItem(product.id);
    toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-primary mb-2">{product.name}</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={18}
                className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
              />
            ))}
            <span className="ml-2 text-gray-600">{product.rating}</span>
          </div>
          <span className="text-gray-600">({product.reviews} reviews)</span>
        </div>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-secondary">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <>
            <span className="text-xl text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="badge bg-red-100 text-red-600">-{discount}% OFF</span>
          </>
        )}
      </div>

      {/* Color Selection */}
      <div>
        <h3 className="font-semibold mb-3">Color: {selectedColor}</h3>
        <div className="flex gap-2">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`px-4 py-2 border-2 rounded-md transition-colors ${
                selectedColor === color
                  ? 'border-secondary bg-secondary/10'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <h3 className="font-semibold mb-3">Size: {selectedSize}</h3>
        <div className="flex gap-2">
          {product.sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-2 border-2 rounded-md transition-colors ${
                selectedSize === size
                  ? 'border-secondary bg-secondary/10'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="font-semibold mb-3">Quantity</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            -
          </button>
          <span className="w-12 text-center font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button onClick={handleAddToCart} className="btn-primary w-full py-3">
          Add to Cart
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleToggleWishlist}
            className={`btn-secondary py-3 flex items-center justify-center gap-2 ${
              inWishlist ? 'bg-red-50 border-red-300 text-red-600' : ''
            }`}
          >
            <Heart size={20} className={inWishlist ? 'fill-current' : ''} />
            {inWishlist ? 'Saved' : 'Save'}
          </button>
          <button onClick={handleShare} className="btn-secondary py-3 flex items-center justify-center gap-2">
            <Share2 size={20} />
            Share
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="border-t border-gray-200 pt-6 space-y-4">
        <div className="flex items-start gap-3">
          <Truck className="text-secondary mt-1" size={20} />
          <div>
            <h4 className="font-semibold">Free Shipping</h4>
            <p className="text-sm text-gray-600">On orders over $50</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <RotateCcw className="text-secondary mt-1" size={20} />
          <div>
            <h4 className="font-semibold">Easy Returns</h4>
            <p className="text-sm text-gray-600">30-day return policy</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Shield className="text-secondary mt-1" size={20} />
          <div>
            <h4 className="font-semibold">Secure Payment</h4>
            <p className="text-sm text-gray-600">Your payment is secure</p>
          </div>
        </div>
      </div>
    </div>
  );
}
