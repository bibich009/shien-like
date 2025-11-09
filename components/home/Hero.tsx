'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-pink-50 to-purple-50 overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <Sparkles className="text-secondary" size={20} />
              <span className="text-sm font-semibold text-primary">New: AI Try-On Feature</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-primary leading-tight">
              Fashion Made
              <span className="text-secondary"> Easy</span>
            </h1>

            <p className="text-xl text-gray-600">
              Discover thousands of styles and try them on virtually with our AI-powered try-on feature before you buy!
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop" className="btn-primary text-center">
                Shop Now
              </Link>
              <Link href="/shop?filter=new" className="btn-secondary text-center">
                Try AI Try-On
              </Link>
            </div>

            <div className="flex items-center space-x-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-primary">100K+</p>
                <p className="text-sm text-gray-600">Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50K+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">4.8★</p>
                <p className="text-sm text-gray-600">Rating</p>
              </div>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop"
                alt="Fashion Model"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute top-10 -right-10 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
