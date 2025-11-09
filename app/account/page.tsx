'use client';

import Link from 'next/link';
import { User, Package, Heart, Settings, LogOut } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Account</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/account/profile" className="card p-6 hover:shadow-lg transition-shadow">
          <User className="text-secondary mb-4" size={48} />
          <h2 className="text-xl font-bold mb-2">Profile</h2>
          <p className="text-gray-600">Manage your personal information</p>
        </Link>

        <Link href="/account/orders" className="card p-6 hover:shadow-lg transition-shadow">
          <Package className="text-secondary mb-4" size={48} />
          <h2 className="text-xl font-bold mb-2">Orders</h2>
          <p className="text-gray-600">Track and manage your orders</p>
        </Link>

        <Link href="/wishlist" className="card p-6 hover:shadow-lg transition-shadow">
          <Heart className="text-secondary mb-4" size={48} />
          <h2 className="text-xl font-bold mb-2">Wishlist</h2>
          <p className="text-gray-600">View your saved items</p>
        </Link>

        <Link href="/account/settings" className="card p-6 hover:shadow-lg transition-shadow">
          <Settings className="text-secondary mb-4" size={48} />
          <h2 className="text-xl font-bold mb-2">Settings</h2>
          <p className="text-gray-600">Manage your preferences</p>
        </Link>

        <button className="card p-6 hover:shadow-lg transition-shadow text-left">
          <LogOut className="text-red-600 mb-4" size={48} />
          <h2 className="text-xl font-bold mb-2">Logout</h2>
          <p className="text-gray-600">Sign out of your account</p>
        </button>
      </div>

      {/* User Info */}
      <div className="card p-6 mt-8">
        <h2 className="text-xl font-bold mb-4">Account Information</h2>
        <div className="space-y-2 text-gray-600">
          <p><span className="font-semibold">Name:</span> Guest User</p>
          <p><span className="font-semibold">Email:</span> guest@example.com</p>
          <p><span className="font-semibold">Member Since:</span> January 2024</p>
        </div>
      </div>
    </div>
  );
}
