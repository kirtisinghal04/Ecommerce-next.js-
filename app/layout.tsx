import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "E-Commerce Store",
  description: "Modern e-commerce application built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-8">
                <Link href="/" className="text-2xl font-bold hover:text-blue-200 transition">
                  ShopHub
                </Link>
                <div className="hidden md:flex space-x-4">
                  <Link href="/" className="hover:text-blue-200 transition px-3 py-2 rounded-md">
                    Products
                  </Link>
                  <Link href="/dashboard" className="hover:text-blue-200 transition px-3 py-2 rounded-md">
                    Dashboard
                  </Link>
                  <Link href="/admin" className="hover:text-blue-200 transition px-3 py-2 rounded-md">
                    Admin
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        <footer className="bg-gray-800 text-white py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p>&copy; 2025 ShopHub E-Commerce. Built with Next.js</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
