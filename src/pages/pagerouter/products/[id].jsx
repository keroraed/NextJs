import Link from 'next/link';
import { useRouter } from 'next/router';
import { useToast } from '@/components/ToastContext';
import { getSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/db';
import Product from '@/models/Product';
import { ArrowLeft, Edit3, Trash2, Tag, ShieldCheck } from 'lucide-react';

export default function ProductDetailsPage({ session, product }) {
  const router = useRouter();
  const toast = useToast();

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const res = await fetch(`/api/products/${product._id}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Product deleted.');
        router.push('/pagerouter');
      } else {
        toast.error(data.message || 'Failed to delete product.');
      }
    } catch (e) {
      console.error(e);
      toast.error('A network error occurred.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Link */}
      <Link
        href="/pagerouter"
        className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-500 font-medium mb-6 text-sm transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Catalog
      </Link>

      {/* Main card */}
      <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8 relative">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-indigo-50 rounded-full blur-3xl pointer-events-none"></div>

        {/* Thumbnail Image */}
        <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm relative">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md">
                <Tag className="w-3 h-3" />
                {product.category || 'beauty'}
              </span>
              <h1 className="text-3xl font-black font-outfit text-gray-900 leading-tight">
                {product.title}
              </h1>
              {product.brand && (
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                  Brand: <span className="text-gray-600">{product.brand}</span>
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 py-3 border-y border-gray-100">
              <span className="text-3xl font-black text-gray-950">${product.price.toFixed(2)}</span>
              <span className="text-xs font-bold text-amber-500 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-xl">
                ★ {product.rating?.toFixed(1) || '4.5'} / 5.0
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Description</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          </div>

          {/* Action Row */}
          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            {session ? (
              <div className="flex items-center gap-3 w-full sm:w-auto sm:justify-end">
                <Link
                  href={`/pagerouter/products/edit/${product._id}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold text-sm transition cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Product
                </Link>
                <button
                  onClick={handleDelete}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-sm transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Sign in to unlock management operations.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = getSession(context.req);
  await connectToDatabase();
  const { id } = context.params;

  try {
    const rawProduct = await Product.findById(id);
    if (!rawProduct) {
      return {
        notFound: true,
      };
    }

    const product = JSON.parse(JSON.stringify(rawProduct));

    return {
      props: {
        session,
        product,
      },
    };
  } catch (error) {
    console.error('Fetch product by ID page error:', error);
    return {
      notFound: true,
    };
  }
}
