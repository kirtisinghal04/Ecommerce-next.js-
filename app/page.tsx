import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { IProduct } from '@/types/product';
import ProductList from '@/components/ProductList';
import { unstable_cache } from 'next/cache';

const getProducts = unstable_cache(
  async (): Promise<IProduct[]> => {
    try {
      await connectDB();
      const products = await Product.find({}).sort({ lastUpdated: -1 }).lean();
      return JSON.parse(JSON.stringify(products));
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },
  ['products-list'],
  {
    revalidate: false,
    tags: ['products']
  }
);

export const dynamic = 'force-static';

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Welcome to ShopHub
        </h1>
        <p className="text-xl text-gray-600">
          Discover amazing products at great prices
        </p>
        <div className="mt-4 inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
          <p className="text-sm font-medium">
            Rendering Strategy: Static Site Generation (SSG) with Client-Side Filtering
          </p>
        </div>
      </div>

      <ProductList initialProducts={products} />
    </div>
  );
}
