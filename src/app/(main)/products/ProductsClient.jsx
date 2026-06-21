'use client';

import { useState, useMemo, useTransition, useDeferredValue } from 'react';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import SortSelect from '@/components/SortSelect';
import ProductCard from '@/components/ProductCard';

export default function ProductsClient({ products }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [isPending, startTransition] = useTransition();

  // Simple useDeferredValue for filtering logic
  const deferredQuery = useDeferredValue(searchQuery);

  // Extract unique brands from products
  const brands = useMemo(() => {
    const brandSet = new Set();
    products.forEach((p) => {
      if (p.brand) brandSet.add(p.brand);
    });
    return Array.from(brandSet).sort();
  }, [products]);

  // Standard change handlers wrapping state changes in startTransition
  const handleBrandChange = (brand) => {
    startTransition(() => {
      setSelectedBrand(brand);
    });
  };

  const handleSortChange = (sort) => {
    startTransition(() => {
      setSortOption(sort);
    });
  };

  // Compute filtered and sorted products using deferred query
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query matches title, category, or brand
    if (deferredQuery) {
      const q = deferredQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.brand && p.brand.toLowerCase().includes(q))
      );
    }

    // Brand filter
    if (selectedBrand) {
      result = result.filter((p) => p.brand === selectedBrand);
    }

    // Sort options
    if (sortOption === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, deferredQuery, selectedBrand, sortOption]);

  return (
    <div className="space-y-6">
      {/* Search, Filter, Sort Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          isPending={isPending || deferredQuery !== searchQuery}
        />
        <div className="flex gap-4 w-full sm:w-auto">
          <FilterBar
            brands={brands}
            selectedBrand={selectedBrand}
            onBrandChange={handleBrandChange}
          />
          <SortSelect value={sortOption} onChange={handleSortChange} />
        </div>
      </div>

      {/* Item Count */}
      <div className="text-sm text-gray-500">
        Showing <span className="font-semibold text-gray-800">{filteredProducts.length}</span> of <span className="font-semibold text-gray-800">{products.length}</span> products
      </div>

      {/* Grid of Product Cards */}
      <div className={isPending ? 'opacity-50 transition-opacity' : 'transition-opacity'}>
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-gray-200 rounded-xl bg-white">
            <p className="text-gray-500 text-sm">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
