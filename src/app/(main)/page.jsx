import Link from 'next/link';
import Image from 'next/image';

async function getFeaturedProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=8');
  const data = await res.json();
  return data.products;
}

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="text-center py-16 space-y-6 bg-white border border-gray-200 rounded-2xl p-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Welcome to Kero Store
        </h1>
        <p className="text-gray-600 text-base max-w-xl mx-auto">
          Your destination for discovering quality products, trusted brands, and great value.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/products"
            className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition text-sm"
          >
            Browse Products
          </Link>
          <Link
            href="/about"
            className="px-6 py-3 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium transition text-sm"
          >
            About Us
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          <Link
            href="/products"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group block bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative aspect-square bg-gray-100">
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 250px"
                  className="object-cover"
                />
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition truncate">
                  {product.title}
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 font-bold">${product.price}</span>
                  <span className="text-amber-500">★ {product.rating.toFixed(1)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
