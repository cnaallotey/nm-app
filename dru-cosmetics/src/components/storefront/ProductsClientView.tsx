'use client';

import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '@/types';
import ProductCard from './ProductCard';
import { Search, Filter, RotateCcw, SlidersHorizontal, Check } from 'lucide-react';

interface ProductsClientViewProps {
  initialProducts: Product[];
}

export default function ProductsClientView({ initialProducts }: ProductsClientViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const categories: { label: string; value: ProductCategory }[] = [
    { label: 'All Skincare', value: 'all' },
    { label: 'Facial Tools', value: 'tools' },
    { label: 'Serums & Glow', value: 'serums' },
    { label: 'Detox Masks', value: 'masks' },
    { label: 'Accessories', value: 'accessories' },
  ];

  // Calculate highest price for slider max
  const maxAvailablePrice = useMemo(() => {
    return Math.max(...initialProducts.map((p) => p.price), 300);
  }, [initialProducts]);

  const filteredProducts = useMemo(() => {
    return initialProducts
      .filter((product) => {
        const matchesCategory =
          selectedCategory === 'all' || product.category === selectedCategory;
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesPrice = product.price <= maxPrice;
        const matchesStock = !inStockOnly || product.inStock;

        return matchesCategory && matchesSearch && matchesPrice && matchesStock;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return 0;
      });
  }, [initialProducts, selectedCategory, searchQuery, maxPrice, inStockOnly, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setMaxPrice(maxAvailablePrice);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const isFilterActive =
    selectedCategory !== 'all' ||
    searchQuery !== '' ||
    maxPrice < maxAvailablePrice ||
    inStockOnly ||
    sortBy !== 'featured';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
          ✦ Authentic Dermal Care Ghana
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-gray-900 font-normal">
          All Skincare & <span className="italic text-brand-600">Beauty Tools</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
          Explore our complete collection of 5-in-1 facial massagers, ultrasonic cleansers, and retinol night serums curated for your daily glass-skin ritual.
        </p>
      </div>

      {/* Main Container with Sidebar + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* SIDEBAR FILTERS (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-3xl border border-editorial-border p-6 space-y-6 sticky top-28">
          <div className="flex items-center justify-between border-b border-editorial-border pb-4">
            <h3 className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-brand-600" />
              <span>Filters</span>
            </h3>
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
              Categories
            </label>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === cat.value
                      ? 'bg-editorial-dark text-white font-bold'
                      : 'text-gray-600 hover:bg-brand-50 hover:text-brand-600'
                  }`}
                >
                  <span>{cat.label}</span>
                  {selectedCategory === cat.value && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Slider Filter */}
          <div className="space-y-2 border-t border-editorial-border pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-gray-700">
              <label className="uppercase tracking-wider">Max Price</label>
              <span className="text-brand-600">GH₵ {maxPrice}</span>
            </div>
            <input
              type="range"
              min={50}
              max={maxAvailablePrice}
              step={10}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>GH₵ 50</span>
              <span>GH₵ {maxAvailablePrice}</span>
            </div>
          </div>

          {/* Availability Filter Toggle */}
          <div className="space-y-2 border-t border-editorial-border pt-4">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block mb-2">
              Availability
            </label>
            <label className="flex items-center gap-3 cursor-pointer text-xs text-gray-700 font-medium select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-gray-300"
              />
              <span>In-Stock Items Only</span>
            </label>
          </div>
        </aside>

        {/* MAIN PRODUCT LISTING AREA */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Top Controls Bar: Search, Mobile Filter Toggle & Sort */}
          <div className="bg-white rounded-3xl border border-editorial-border p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search serums, facial massagers, cleansers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-full border border-editorial-border focus:outline-none focus:border-brand-500 bg-editorial-sand/30"
              />
            </div>

            {/* Controls Right */}
            <div className="flex items-center gap-3 justify-between sm:justify-end">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="lg:hidden px-4 py-2.5 rounded-full border border-editorial-border bg-white text-xs font-bold text-gray-700 flex items-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4 text-brand-600" />
                <span>Filters</span>
              </button>

              {/* Sort Selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-medium hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="px-4 py-2.5 text-xs font-semibold rounded-full border border-editorial-border bg-white text-gray-700 focus:outline-none focus:border-brand-500"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

          </div>

          {/* Mobile Filter Drawer / Collapse */}
          {mobileFilterOpen && (
            <div className="lg:hidden bg-white rounded-3xl border border-editorial-border p-5 space-y-5 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-editorial-border pb-3">
                <h4 className="font-bold text-sm text-gray-900">Filter Products</h4>
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-semibold text-brand-600"
                >
                  Reset
                </button>
              </div>

              {/* Categories */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setSelectedCategory(cat.value)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                        selectedCategory === cat.value
                          ? 'bg-editorial-dark text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Max Price */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span>Max Price:</span>
                  <span className="text-brand-600">GH₵ {maxPrice}</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={maxAvailablePrice}
                  step={10}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>

              {/* In Stock */}
              <label className="flex items-center gap-2 text-xs font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="w-4 h-4 rounded text-brand-600"
                />
                <span>In-Stock Only</span>
              </label>
            </div>
          )}

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-gray-500 px-2">
            <span>
              Showing <strong className="text-gray-900">{filteredProducts.length}</strong> of{' '}
              {initialProducts.length} products
            </span>
            {isFilterActive && (
              <span className="text-brand-600 font-semibold">Active filters applied</span>
            )}
          </div>

          {/* Product Grid Listing */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-editorial-border p-8 space-y-3">
              <p className="font-serif text-xl font-bold text-gray-800">
                No products found matching your filters
              </p>
              <p className="text-xs text-gray-500">
                Try adjusting your price range, clearing your search query, or selecting another category.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-6 py-2.5 rounded-full bg-brand-600 text-white text-xs font-bold shadow-md hover:bg-brand-700 transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
