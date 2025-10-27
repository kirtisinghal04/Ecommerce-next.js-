import Link from 'next/link';
import { IProduct } from '@/types/product';

interface ProductCardProps {
  product: IProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isLowStock = product.inventory < 10;
  
  return (
    <Link href={`/products/${product.slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-48 flex items-center justify-center">
          <div className="text-white text-6xl font-bold opacity-20">
            {product.name.charAt(0)}
          </div>
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
              {product.name}
            </h3>
            {isLowStock && (
              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full ml-2 whitespace-nowrap">
                Low Stock
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">
            {product.description}
          </p>
          <div className="flex justify-between items-center mt-auto">
            <span className="text-2xl font-bold text-blue-600">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-sm text-gray-500">
              Stock: {product.inventory}
            </span>
          </div>
          <div className="mt-2">
            <span className="inline-block bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
