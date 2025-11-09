'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ShopFilters() {
  const [expandedSections, setExpandedSections] = useState<string[]>([
    'category',
    'price',
    'size',
  ]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const FilterSection = ({
    title,
    id,
    children,
  }: {
    title: string;
    id: string;
    children: React.ReactNode;
  }) => {
    const isExpanded = expandedSections.includes(id);

    return (
      <div className="border-b border-gray-200 pb-4 mb-4">
        <button
          onClick={() => toggleSection(id)}
          className="flex items-center justify-between w-full font-semibold mb-3"
        >
          {title}
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {isExpanded && <div className="space-y-2">{children}</div>}
      </div>
    );
  };

  return (
    <div className="card p-6 sticky top-24">
      <h2 className="text-xl font-bold mb-6">Filters</h2>

      <FilterSection title="Category" id="category">
        {['Women', 'Men', 'Kids', 'Accessories'].map(category => (
          <label key={category} className="flex items-center cursor-pointer">
            <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
            <span className="text-gray-700">{category}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Price Range" id="price">
        <label className="flex items-center cursor-pointer">
          <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
          <span className="text-gray-700">Under $25</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
          <span className="text-gray-700">$25 - $50</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
          <span className="text-gray-700">$50 - $100</span>
        </label>
        <label className="flex items-center cursor-pointer">
          <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
          <span className="text-gray-700">Over $100</span>
        </label>
      </FilterSection>

      <FilterSection title="Size" id="size">
        {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
          <label key={size} className="flex items-center cursor-pointer">
            <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
            <span className="text-gray-700">{size}</span>
          </label>
        ))}
      </FilterSection>

      <FilterSection title="Color" id="color">
        <div className="grid grid-cols-5 gap-2">
          {['Black', 'White', 'Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Gray', 'Brown'].map(color => (
            <button
              key={color}
              className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-secondary transition-colors"
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Rating" id="rating">
        {[4, 3, 2, 1].map(rating => (
          <label key={rating} className="flex items-center cursor-pointer">
            <input type="checkbox" className="mr-2 rounded text-secondary focus:ring-secondary" />
            <span className="text-gray-700">{rating}+ ★</span>
          </label>
        ))}
      </FilterSection>

      <button className="btn-secondary w-full mt-4">Clear All Filters</button>
    </div>
  );
}
