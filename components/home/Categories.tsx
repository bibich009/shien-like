import Link from 'next/link';

export default function Categories() {
  const categories = [
    {
      name: 'Women',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop',
      href: '/shop/women',
    },
    {
      name: 'Men',
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=500&fit=crop',
      href: '/shop/men',
    },
    {
      name: 'Kids',
      image: 'https://images.unsplash.com/photo-1503919436766-1e0ae3a6e00f?w=400&h=500&fit=crop',
      href: '/shop/kids',
    },
    {
      name: 'Accessories',
      image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400&h=500&fit=crop',
      href: '/shop/accessories',
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={category.href}
            className="group relative overflow-hidden rounded-lg aspect-[3/4] card"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white text-xl font-bold">{category.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
