'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Product } from '@/types';
import ProductGallery from '@/components/products/ProductGallery';
import ProductInfo from '@/components/products/ProductInfo';
import AITryOn from '@/components/products/AITryOn';
import ProductReviews from '@/components/products/ProductReviews';
import RelatedProducts from '@/components/products/RelatedProducts';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock product data - will be replaced with API call
    const mockProduct: Product = {
      id: params.id as string,
      name: 'Floral Print Summer Dress',
      description: `This beautiful floral print dress is perfect for any summer occasion.
      Made from high-quality, breathable fabric that keeps you cool and comfortable all day long.

      Features:
      • Lightweight and breathable fabric
      • Flattering fit for all body types
      • Easy to care for - machine washable
      • Perfect for casual or semi-formal occasions
      • Available in multiple colors and sizes

      Material: 95% Cotton, 5% Spandex
      Care Instructions: Machine wash cold, tumble dry low`,
      price: 29.99,
      originalPrice: 49.99,
      images: [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1200&fit=crop',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&h=1200&fit=crop',
      ],
      category: 'women',
      subcategory: 'dresses',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Blue Floral', 'Pink Floral', 'Yellow Floral'],
      rating: 4.5,
      reviews: 128,
      inStock: true,
      tags: ['summer', 'casual', 'trending'],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setProduct(mockProduct);
    setLoading(false);
  }, [params.id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-12 h-12 border-4 border-secondary border-t-transparent rounded-full mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        <ProductGallery images={product.images} />
        <ProductInfo product={product} />
      </div>

      {/* AI Try-On Section */}
      <AITryOn product={product} />

      {/* Product Description */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Product Description</h2>
        <div className="prose max-w-none text-gray-600 whitespace-pre-line">
          {product.description}
        </div>
      </div>

      {/* Reviews */}
      <ProductReviews productId={product.id} />

      {/* Related Products */}
      <RelatedProducts category={product.category} currentProductId={product.id} />
    </div>
  );
}
