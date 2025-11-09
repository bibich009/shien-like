'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/products/ProductCard';
import { Product } from '@/types';

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  // Mock products for now - will be replaced with API call
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Floral Print Summer Dress',
        description: 'Beautiful floral print dress perfect for summer',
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
        tags: ['summer', 'casual', 'trending'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Classic Denim Jacket',
        description: 'Timeless denim jacket for any occasion',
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
        tags: ['classic', 'versatile'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '3',
        name: 'Striped Cotton T-Shirt',
        description: 'Comfortable cotton t-shirt with stripes',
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
        description: 'Flattering high-waist skinny jeans',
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
    ];

    setProducts(mockProducts);
  }, []);

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold">Featured Products</h2>
        <a href="/shop" className="text-secondary hover:text-accent font-semibold">
          View All →
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
