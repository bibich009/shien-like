'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  userName: string;
  userImage?: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

interface ProductReviewsProps {
  productId: string;
}

export default function ProductReviews({ productId }: ProductReviewsProps) {
  const [reviews] = useState<Review[]>([
    {
      id: '1',
      userName: 'Sarah Johnson',
      rating: 5,
      comment: 'Absolutely love this! The fit is perfect and the material is high quality. The AI try-on feature really helped me choose the right size.',
      date: '2024-01-15',
    },
    {
      id: '2',
      userName: 'Emily Chen',
      rating: 4,
      comment: 'Great product! Colors are vibrant and it arrived quickly. Only wish there were more size options.',
      date: '2024-01-10',
    },
    {
      id: '3',
      userName: 'Jessica Williams',
      rating: 5,
      comment: 'This exceeded my expectations! The quality is amazing for the price. Will definitely buy more.',
      date: '2024-01-05',
    },
  ]);

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const ratingCounts = [5, 4, 3, 2, 1].map(
    rating => reviews.filter(r => r.rating === rating).length
  );

  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Rating Summary */}
        <div className="md:col-span-1 card p-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {averageRating.toFixed(1)}
            </div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.floor(averageRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">{reviews.length} reviews</p>
          </div>

          <div className="mt-6 space-y-2">
            {ratingCounts.map((count, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <span className="w-8">{5 - index}★</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-400"
                    style={{ width: `${(count / reviews.length) * 100}%` }}
                  ></div>
                </div>
                <span className="w-8 text-gray-600">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews List */}
        <div className="md:col-span-2 space-y-4">
          {reviews.map(review => (
            <div key={review.id} className="card p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="font-semibold text-gray-600">
                      {review.userName[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{review.userName}</p>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < review.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }
                    />
                  ))}
                </div>
              </div>
              <p className="text-gray-700">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
