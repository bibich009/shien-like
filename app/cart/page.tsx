'use client';

import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="mx-auto mb-4 text-gray-400" size={64} />
        <h1 className="text-2xl font-bold mb-2">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-6">Add some items to get started!</p>
        <Link href="/shop" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const handleRemove = (id: string) => {
    removeItem(id);
    toast.success('Item removed from cart');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card p-4 flex gap-4">
              <Link href={`/product/${item.productId}`} className="flex-shrink-0">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-24 h-32 object-cover rounded-md"
                />
              </Link>

              <div className="flex-1">
                <Link
                  href={`/product/${item.productId}`}
                  className="font-semibold text-lg hover:text-secondary transition-colors"
                >
                  {item.product.name}
                </Link>

                <div className="text-sm text-gray-600 mt-1">
                  <p>Size: {item.size}</p>
                  <p>Color: {item.color}</p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-bold text-lg">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(getTotalPrice())}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>{getTotalPrice() > 50 ? 'FREE' : formatPrice(5.99)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>{formatPrice(getTotalPrice() * 0.1)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-secondary">
                  {formatPrice(
                    getTotalPrice() + (getTotalPrice() > 50 ? 0 : 5.99) + getTotalPrice() * 0.1
                  )}
                </span>
              </div>
            </div>

            {getTotalPrice() < 50 && (
              <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-md mb-4">
                Add {formatPrice(50 - getTotalPrice())} more for FREE shipping!
              </div>
            )}

            <Link href="/checkout" className="btn-primary w-full py-3 text-center block mb-3">
              Proceed to Checkout
            </Link>

            <Link href="/shop" className="btn-secondary w-full py-3 text-center block">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
