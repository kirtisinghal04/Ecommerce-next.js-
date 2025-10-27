import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { IProduct } from '@/types/product';
import { Package, AlertTriangle, TrendingUp, Layers } from 'lucide-react';

async function getDashboardData() {
  try {
    await connectDB();
    const products = await Product.find({}).lean();
    
    const parsedProducts: IProduct[] = JSON.parse(JSON.stringify(products));
    
    const totalProducts = parsedProducts.length;
    const lowStockProducts = parsedProducts.filter((p) => p.inventory < 10);
    const outOfStockProducts = parsedProducts.filter((p) => p.inventory === 0);
    const totalInventoryValue = parsedProducts.reduce(
      (sum, p) => sum + p.price * p.inventory,
      0
    );
    
    const categories = Array.from(
      new Set(parsedProducts.map((p) => p.category))
    );
    
    return {
      totalProducts,
      lowStockProducts,
      outOfStockProducts,
      totalInventoryValue,
      categories,
      products: parsedProducts,
    };
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return {
      totalProducts: 0,
      lowStockProducts: [],
      outOfStockProducts: [],
      totalInventoryValue: 0,
      categories: [],
      products: [],
    };
  }
}

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function DashboardPage() {
  const data = await getDashboardData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Inventory Dashboard
        </h1>
        <div className="bg-green-100 text-green-800 px-4 py-2 rounded-lg inline-block">
          <p className="text-sm font-medium">
            Rendering Strategy: Server-Side Rendering (SSR) - Always fresh, live data
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Total Products</h3>
          <p className="text-3xl font-bold text-gray-900">{data.totalProducts}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Low Stock Alert</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {data.lowStockProducts.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Out of Stock</h3>
          <p className="text-3xl font-bold text-red-600">
            {data.outOfStockProducts.length}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Total Inventory Value</h3>
          <p className="text-3xl font-bold text-green-600">
            ${data.totalInventoryValue.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Layers className="w-5 h-5 text-purple-600 mr-2" />
            <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.categories.map((category) => (
              <span
                key={category}
                className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Quick Stats
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Average Price</span>
              <span className="font-semibold">
                $
                {data.totalProducts > 0
                  ? (
                      data.products.reduce((sum, p) => sum + p.price, 0) /
                      data.totalProducts
                    ).toFixed(2)
                  : '0.00'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Stock Units</span>
              <span className="font-semibold">
                {data.products.reduce((sum, p) => sum + p.inventory, 0)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {data.lowStockProducts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
            Low Stock Products (Less than 10 units)
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.lowStockProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-semibold ${
                        product.inventory === 0 ? 'text-red-600' : 'text-yellow-600'
                      }`}>
                        {product.inventory}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${product.price.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
