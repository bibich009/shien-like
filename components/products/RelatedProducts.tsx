'use client';

import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import { Product } from '@/types';

interface RelatedProductsProps {
  category: string;
  currentProductId: string;
}

export default function RelatedProducts({ category, currentProductId }: RelatedProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Mock related products - will be replaced with API call
    const mockProducts: Product[] = [
      {
        id: '10',
        name: 'Summer Casual Top',
        description: 'Lightweight and comfortable',
        price: 24.99,
        originalPrice: 39.99,
        images: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'tops',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['White', 'Black', 'Beige'],
        rating: 4.4,
        reviews: 76,
        inStock: true,
        tags: ['summer', 'casual'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '11',
        name: 'Elegant Midi Skirt',
        description: 'Perfect for any occasion',
        price: 34.99,
        images: ['https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'bottoms',
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        colors: ['Navy', 'Black', 'Burgundy'],
        rating: 4.7,
        reviews: 142,
        inStock: true,
        tags: ['elegant', 'versatile'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '12',
        name: 'Bohemian Maxi Dress',
        description: 'Flowy and comfortable',
        price: 42.99,
        originalPrice: 69.99,
        images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'dresses',
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Floral Blue', 'Floral Pink'],
        rating: 4.6,
        reviews: 98,
        inStock: true,
        tags: ['bohemian', 'summer'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '13',
        name: 'Cropped Cardigan',
        description: 'Cozy and stylish',
        price: 28.99,
        images: ['https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=400&h=600&fit=crop'],
        category: 'women',
        subcategory: 'outerwear',
        sizes: ['XS', 'S', 'M', 'L'],
        colors: ['Cream', 'Pink', 'Lavender'],
        rating: 4.5,
        reviews: 64,
        inStock: true,
        tags: ['cozy', 'layering'],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setProducts(mockProducts.filter(p => p.id !== currentProductId).slice(0, 4));
  }, [category, currentProductId]);

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
