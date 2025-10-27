'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import SearchFilter from '@/components/SearchFilter';
import { IProduct } from '@/types/product';

interface ProductListProps {
  initialProducts: IProduct[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
  const [products] = useState<IProduct[]>(initialProducts);
  const [filteredProducts, setFilteredProducts] = useState<IProduct[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories] = useState<string[]>(
    Array.from(new Set(initialProducts.map((p) => p.category))) as string[]
  );

  useEffect(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    setFilteredProducts(filtered);
  }, [searchTerm, selectedCategory, products]);

  return (
    <>
      <SearchFilter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
      />

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found</p>
        </div>
      ) : (
        <>
          <div className="mb-4 text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
