'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X
} from 'lucide-react';
import { useCartStore, useWishlistStore } from '@/lib/store';
import SearchBar from './SearchBar';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const cartItems = useCartStore(state => state.getTotalItems());
  const wishlistItems = useWishlistStore(state => state.items.length);

  const categories = [
    { name: 'Women', href: '/shop/women' },
    { name: 'Men', href: '/shop/men' },
    { name: 'Kids', href: '/shop/kids' },
    { name: 'Accessories', href: '/shop/accessories' },
    { name: 'New Arrivals', href: '/shop/new' },
    { name: 'Sale', href: '/shop/sale' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Banner */}
      <div className="bg-primary text-white text-center py-2 text-sm">
        <p>Free Shipping on Orders Over $50 | Use Code: FREESHIP</p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-primary">
            SHEIN
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-gray-700 hover:text-secondary transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden lg:block flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <button
              className="lg:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search size={22} />
            </button>

            <Link href="/account" className="hover:text-secondary transition-colors">
              <User size={22} />
            </Link>

            <Link href="/wishlist" className="relative hover:text-secondary transition-colors">
              <Heart size={22} />
              {wishlistItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistItems}
                </span>
              )}
            </Link>

            <Link href="/cart" className="relative hover:text-secondary transition-colors">
              <ShoppingCart size={22} />
              {cartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="lg:hidden pb-4">
            <SearchBar />
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200">
          <nav className="container mx-auto px-4 py-4 space-y-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="block text-gray-700 hover:text-secondary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
