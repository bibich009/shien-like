'use client';

import { useState, useEffect } from 'react';
import { useWishlistStore } from '@/lib/store';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/types';
import { Heart } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const wishlistItems = useWishlistStore(state => state.items);
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Mock products - will be replaced with API call
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Floral Print Summer Dress',
        description: 'Beautiful floral print dress',
        price: 29.99,
        originalPrice: 49.99,
        images: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'dresses',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Blue', 'Pink', 'Yellow'],
        rating: 4.5,
        reviews: 128,
        inStock: true,
        tags: ['summer'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Classic Denim Jacket',
        description: 'Timeless denim jacket',
        price: 59.99,
        originalPrice: 89.99,
        images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'jackets',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Blue', 'Black'],
        rating: 4.8,
        reviews: 256,
        inStock: true,
        tags: ['classic'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setProducts(mockProducts.filter(p => wishlistItems.includes(p.id)));
  }, [wishlistItems]);

  if (wishlistItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Heart className="mx-auto mb-4 text-gray-400" size={64} />
        <h1 className="text-2xl font-bold mb-2">Your Wishlist is Empty</h1>
        <p className="text-gray-600 mb-6">Save items you love for later!</p>
        <Link href="/shop" className="btn-primary inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist ({wishlistItems.length} items)</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
