'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import ShopFilters from '@/components/shop/ShopFilters';
import { Product } from '@/types';
import { Filter } from 'lucide-react';

export default function ShopPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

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
        tags: ['summer', 'casual'],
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
      {
        id: '3',
        name: 'Striped Cotton T-Shirt',
        description: 'Comfortable cotton t-shirt',
        price: 19.99,
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'tops',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['White/Black', 'Red/White'],
        rating: 4.3,
        reviews: 89,
        inStock: true,
        tags: ['casual', 'everyday'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '4',
        name: 'High-Waist Skinny Jeans',
        description: 'Flattering high-waist jeans',
        price: 45.99,
        originalPrice: 65.99,
        images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'bottoms',
        sizes: ['24', '26', '28', '30', '32'],
        colors: ['Dark Blue', 'Black', 'Light Blue'],
        rating: 4.6,
        reviews: 342,
        inStock: true,
        tags: ['denim', 'essential'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '5',
        name: 'Leather Crossbody Bag',
        description: 'Elegant leather bag',
        price: 79.99,
        images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=600&fit=crop'],
        category: 'accessories',
        subcategory: 'bags',
        sizes: ['One Size'],
        colors: ['Black', 'Brown', 'Tan'],
        rating: 4.7,
        reviews: 213,
        inStock: true,
        tags: ['leather', 'accessory'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '6',
        name: 'Casual Sneakers',
        description: 'Comfortable everyday sneakers',
        price: 54.99,
        originalPrice: 79.99,
        images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=600&fit=crop'],
        category: 'accessories',
        subcategory: 'shoes',
        sizes: ['6', '7', '8', '9', '10'],
        colors: ['White', 'Black', 'Gray'],
        rating: 4.4,
        reviews: 567,
        inStock: true,
        tags: ['sneakers', 'casual'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setProducts(mockProducts);
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-secondary border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Shop All Products</h1>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="lg:hidden btn-secondary flex items-center gap-2"
        >
          <Filter size={20} />
          Filters
        </button>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
          <ShopFilters />
        </div>

        {/* Products */}
        <div className="lg:col-span-3">
          <div className="mb-4 text-gray-600">
            Showing {products.length} products
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">No products found</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
