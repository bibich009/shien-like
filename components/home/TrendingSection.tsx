import Link from 'next/link';

export default function TrendingSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Trending Now</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/shop?tag=summer" className="card overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1523359346063-d879354c0ea5?w=600&h=400&fit=crop"
              alt="Summer Collection"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Summer Vibes</h3>
              <p className="text-gray-600">Light and breezy styles</p>
            </div>
          </Link>

          <Link href="/shop?tag=formal" className="card overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=400&fit=crop"
              alt="Formal Wear"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Office Ready</h3>
              <p className="text-gray-600">Professional and chic</p>
            </div>
          </Link>

          <Link href="/shop?tag=athleisure" className="card overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1556906965-88e0f50ee0ab?w=600&h=400&fit=crop"
              alt="Athleisure"
              className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Athleisure</h3>
              <p className="text-gray-600">Comfort meets style</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
