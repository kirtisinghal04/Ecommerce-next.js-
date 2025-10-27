import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Package, DollarSign, Tag } from 'lucide-react';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import { IProduct } from '@/types/product';

async function getProduct(slug: string): Promise<IProduct | null> {
  try {
    await connectDB();
    const product = await Product.findOne({ slug }).lean();
    
    if (!product) return null;
    
    return JSON.parse(JSON.stringify(product));
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

async function getAllProductSlugs(): Promise<string[]> {
  try {
    await connectDB();
    const products = await Product.find({}).select('slug').lean();
    return products.map((p: any) => p.slug);
  } catch (error) {
    console.error('Error fetching product slugs:', error);
    return [];
  }
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export const revalidate = 60;

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);

  if (!product) {
    notFound();
  }

  const isLowStock = product.inventory < 10;
  const lastUpdatedDate = new Date(product.lastUpdated).toLocaleString();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Products
      </Link>

      <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg mb-8 inline-block">
        <p className="text-sm font-medium">
          Rendering Strategy: Incremental Static Regeneration (ISR) - Revalidates every 60 seconds
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-12 flex items-center justify-center min-h-[400px]">
            <div className="text-white text-9xl font-bold opacity-30">
              {product.name.charAt(0)}
            </div>
          </div>

          <div className="p-8 lg:p-12">
            <div className="mb-4">
              <span className="inline-block bg-purple-100 text-purple-800 text-sm px-4 py-2 rounded-full">
                {product.category}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="flex items-center mb-2">
                  <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm text-gray-600">Price</span>
                </div>
                <p className="text-3xl font-bold text-blue-600">
                  ${product.price.toFixed(2)}
                </p>
              </div>

              <div className={`rounded-lg p-6 ${
                isLowStock ? 'bg-red-50' : 'bg-green-50'
              }`}>
                <div className="flex items-center mb-2">
                  <Package className="w-5 h-5 text-gray-600 mr-2" />
                  <span className="text-sm text-gray-600">Stock</span>
                </div>
                <p className={`text-3xl font-bold ${
                  isLowStock ? 'text-red-600' : 'text-green-600'
                }`}>
                  {product.inventory}
                </p>
                {isLowStock && (
                  <p className="text-sm text-red-600 mt-1">Low Stock!</p>
                )}
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <div className="flex items-center mb-2">
                  <Tag className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="text-sm text-gray-600">SKU</span>
                </div>
                <p className="text-sm font-mono text-purple-600 break-all">
                  {product.id}
                </p>
              </div>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm text-gray-500">
                Last updated: {lastUpdatedDate}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
