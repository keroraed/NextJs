import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-gray-50 border-b border-gray-100">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, 250px"
          className="object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {product.brand && (
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
            {product.brand}
          </span>
        )}
        <h3 className="text-sm font-semibold text-gray-900 truncate group-hover:text-indigo-600 transition">
          {product.title}
        </h3>
        <div className="flex items-center justify-between pt-1">
          <span className="text-sm font-bold text-gray-900">
            ${product.price}
          </span>
          <span className="text-xs text-amber-500 font-semibold">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </Link>
  );
}
