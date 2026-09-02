'use client';

import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '@/types';
import ProductCard from './ProductCard';
import { Search, Sparkles } from 'lucide-react';

interface ProductGridProps {
  initialProducts: Product[];
}

export default function ProductGrid({ initialProducts }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const categories: { label: string; value: ProductCategory }[] = [
    { label: '✨ All Skincare', value: 'all' },
    { label: '💆‍♀️ Facial Tools', value: 'tools' },
    { label: '💧 Serums & Glow', value: 'serums' },
    { label: '🍃 Detox Masks', value: 'masks' },
    { label: '🎀 Accessories', value: 'accessories' },
  ];

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((product) => {
        const matchesCategory =
          selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
  }, [initialProducts, selectedCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-2">
            Curated Skincare & Beauty Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-900 font-normal">
            Explore All <span className="italic text-brand-600">Products</span>
          </h2>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search serums, massagers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-full border border-editorial-border focus:outline-none focus:border-brand-500 bg-white shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="w-full sm:w-auto px-4 py-2.5 text-xs font-semibold rounded-full border border-editorial-border bg-white text-gray-700 focus:outline-none focus:border-brand-500 shadow-sm"
            >
              <option value="featured">Featured First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Tabs */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setSelectedCategory(cat.value)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              selectedCategory === cat.value
                ? 'bg-editorial-dark text-white shadow-md scale-105'
                : 'bg-white border border-editorial-border text-gray-600 hover:border-brand-300 hover:text-brand-600'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid Showcase */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-editorial-border p-8">
          <p className="font-serif text-xl font-bold text-gray-800">No products found matching &ldquo;{searchQuery}&rdquo;</p>
          <p className="text-xs text-gray-500 mt-1">Try clearing your search query or selecting a different category.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 px-6 py-2.5 rounded-full bg-brand-600 text-white text-xs font-bold shadow"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
