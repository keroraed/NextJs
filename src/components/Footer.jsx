import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white text-gray-500 py-10 mt-auto text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Info */}
          <div className="space-y-3">
            <Link href="/" className="inline-block text-lg font-bold text-indigo-600">
              Kero Store
            </Link>
            <p className="text-xs text-gray-400 max-w-sm">
              Discover a carefully curated collection of products. Built as a Next.js lab assignment.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-gray-800 font-semibold text-xs tracking-wider uppercase mb-3">Shop</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link href="/products" className="hover:text-gray-900 transition">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-gray-800 font-semibold text-xs tracking-wider uppercase mb-3">Connect</h3>
            <div className="flex gap-4 text-xs text-indigo-600 font-medium">
              <a href="#" className="hover:underline">Twitter</a>
              <a href="#" className="hover:underline">GitHub</a>
              <a href="#" className="hover:underline">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-6 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>&copy; {currentYear} Kero Store. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
