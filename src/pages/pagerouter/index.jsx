import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useToast } from '@/components/ToastContext';
import { getSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/db';
import Product from '@/models/Product';
import { PlusCircle, Edit3, Trash2, Quote, Sparkles, LogIn } from 'lucide-react';

export default function PageRouterHome({ session, products, quote }) {
  const router = useRouter();
  const toast = useToast();

  const loginSuccess = router.query.loginSuccess;
  const logoutSuccess = router.query.logoutSuccess;

  useEffect(() => {
    if (loginSuccess) {
      toast.success('Welcome back! You are logged in successfully.');
      router.replace('/pagerouter', undefined, { shallow: true });
    }
  }, [loginSuccess, toast, router]);

  useEffect(() => {
    if (logoutSuccess) {
      toast.info('You have logged out successfully.');
      router.replace('/pagerouter', undefined, { shallow: true });
    }
  }, [logoutSuccess, toast, router]);

  const handleDelete = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Product deleted.');
        // Refresh server-side props
        router.replace(router.asPath);
      } else {
        toast.error(data.message || 'Failed to delete product.');
      }
    } catch (e) {
      console.error(e);
      toast.error('A network error occurred.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-center py-16 px-8 rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(99,102,241,0.15),transparent)] pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            Page Router Sandbox
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight font-outfit">
            Welcome to Kero Store
          </h1>
          <p className="text-indigo-200/80 text-sm sm:text-base leading-relaxed">
            Discover a premium shopping showcase, featuring secure cookie sessions, SSR quote generation, and full MongoDB Mongoose CRUD operations.
          </p>

          {!session && (
            <div className="pt-2 flex justify-center gap-4">
              <Link
                href="/pagerouter/auth/signin"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-950 hover:bg-gray-100 font-bold text-sm transition shadow-lg cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Sign In to See All Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Quote/News (SSR) Section */}
      {quote && (
        <section className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-indigo-50 rounded-full blur-xl pointer-events-none"></div>
          <div className="flex gap-4 items-start relative z-10">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl flex-shrink-0">
              <Quote className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block">SSR Quote of the Day</span>
              <p className="text-gray-800 text-sm font-medium italic">"{quote.content}"</p>
              <p className="text-gray-400 text-xs font-semibold">&mdash; {quote.author || 'Unknown'}</p>
            </div>
          </div>
        </section>
      )}

      {/* Products Showcase Section */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-2xl font-bold font-outfit text-gray-900">
              Products Catalog
            </h2>
            <p className="text-gray-500 text-xs mt-0.5">
              {!session ? 'Showing a featured selection of 3 products. Sign in to view the full list.' : `Showing all ${products.length} products available.`}
            </p>
          </div>

          {session && (
            <Link
              href="/pagerouter/products/create"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-lg shadow-indigo-100 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              Add Product
            </Link>
          )}
        </div>

        {products.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-gray-200 rounded-2xl bg-white">
            <p className="text-gray-500 text-sm">No products found in the catalog.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="group relative flex flex-col bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                {/* Thumbnail Image */}
                <div className="aspect-[4/3] bg-gray-50 relative overflow-hidden border-b border-gray-100">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-gray-100 text-xs font-bold text-indigo-600 shadow-sm">
                    {product.category || 'beauty'}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition text-sm sm:text-base line-clamp-1">
                        {product.title}
                      </h3>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-lg font-black text-gray-900">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs font-bold text-amber-500 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                      ★ {product.rating?.toFixed(1) || '4.5'}
                    </span>
                  </div>

                  {/* Actions (Update/Delete for Auth Users) */}
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <Link
                      href={`/pagerouter/products/${product._id}`}
                      className="text-xs font-semibold text-gray-500 hover:text-indigo-600 transition"
                    >
                      View Details &rarr;
                    </Link>

                    {session && (
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/pagerouter/products/edit/${product._id}`}
                          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                          title="Edit Product"
                        >
                          <Edit3 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(product._id)}
                          className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export async function getServerSideProps(context) {
  try {
    const session = getSession(context.req);
    await connectToDatabase();

    // Fetch quote from API with robust fallback
    let quote = {
      content: "The best way to predict the future is to create it.",
      author: "Peter Drucker"
    };
    try {
      const quoteRes = await fetch('https://api.quotable.io/random?maxLength=100');
      if (quoteRes.ok) {
        const quoteData = await quoteRes.json();
        quote = {
          content: quoteData.content,
          author: quoteData.author
        };
      }
    } catch (err) {
      console.warn('Quote API failed, using fallback:', err.message);
    }

    // Determine query limit based on authorization state
    const limit = session ? null : 3;
    let query = Product.find({}).sort({ createdAt: -1 });
    if (limit) {
      query = query.limit(limit);
    }

    const rawProducts = await query;
    const products = JSON.parse(JSON.stringify(rawProducts));

    return {
      props: {
        session,
        products,
        quote,
      },
    };
  } catch (error) {
    console.error('getServerSideProps error:', error);
    return {
      props: {
        session: null,
        products: [],
        quote: null,
      },
    };
  }
}
