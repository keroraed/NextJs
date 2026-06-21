import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useToast } from '@/components/ToastContext';
import { Sparkles, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProductForm({ initialData }) {
  const router = useRouter();
  const toast = useToast();
  const isEdit = !!initialData;

  const [state, formAction, isPending] = useActionState(async (prevState, formData) => {
    const title = formData.get('title')?.trim();
    const priceRaw = formData.get('price');
    const description = formData.get('description')?.trim();
    const category = formData.get('category')?.trim();
    const brand = formData.get('brand')?.trim();
    const thumbnail = formData.get('thumbnail')?.trim();

    if (!title || !priceRaw) {
      return { error: 'Title and price are required.' };
    }

    const price = parseFloat(priceRaw);
    if (isNaN(price) || price < 0) {
      return { error: 'Price must be a valid number greater than or equal to 0.' };
    }

    try {
      const url = isEdit ? `/api/products/${initialData._id}` : '/api/products';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, price, description, category, brand, thumbnail })
      });

      const data = await res.json();

      if (!res.ok) {
        return { error: data.message || 'Operation failed.' };
      }

      return { success: true, message: isEdit ? 'Product updated successfully!' : 'Product created successfully!' };
    } catch (e) {
      return { error: 'A network error occurred. Please try again.' };
    }
  }, { success: null, error: null, message: null });

  useEffect(() => {
    if (state?.success) {
      toast.success(state.message);
      router.push('/pagerouter');
    } else if (state?.error) {
      toast.error(state.error);
    }
  }, [state, toast, router]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Back Button */}
      <Link
        href="/pagerouter"
        className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-500 font-medium mb-6 text-sm transition"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Form Container */}
      <div className="relative overflow-hidden bg-white/80 backdrop-blur-md border border-gray-200 p-8 rounded-2xl shadow-xl">
        {/* Glow Effect */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isEdit ? 'Update Product' : 'Add New Product'}
            </h1>
            <p className="text-gray-500 text-xs mt-0.5">
              Fill in the details below to publish this product.
            </p>
          </div>
        </div>

        <form action={formAction} className="space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Product Title *</label>
            <input
              type="text"
              name="title"
              defaultValue={initialData?.title || ''}
              placeholder="e.g. Essence Mascara Lash Princess"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Price */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Price ($) *</label>
              <input
                type="number"
                name="price"
                step="0.01"
                min="0"
                defaultValue={initialData?.price || ''}
                placeholder="e.g. 9.99"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Category</label>
              <input
                type="text"
                name="category"
                defaultValue={initialData?.category || ''}
                placeholder="e.g. beauty, fragrances"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Brand */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Brand</label>
              <input
                type="text"
                name="brand"
                defaultValue={initialData?.brand || ''}
                placeholder="e.g. Essence"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              />
            </div>

            {/* Thumbnail URL */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700 block">Image Thumbnail URL</label>
              <input
                type="url"
                name="thumbnail"
                defaultValue={initialData?.thumbnail || ''}
                placeholder="e.g. https://domain.com/image.png"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 block">Description</label>
            <textarea
              name="description"
              defaultValue={initialData?.description || ''}
              placeholder="Provide a detailed description of the product features, specifications, and materials..."
              rows={4}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm resize-none"
            ></textarea>
          </div>

          {/* Form Actions */}
          <div className="pt-4 flex items-center justify-end gap-4 border-t border-gray-100">
            <Link
              href="/pagerouter"
              className="px-5 py-2.5 rounded-xl text-gray-500 hover:text-gray-700 hover:bg-gray-50 font-semibold text-sm transition cursor-pointer text-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isPending}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition flex items-center gap-2 shadow-lg shadow-indigo-100 hover:shadow-indigo-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-4 h-4" />
              {isPending ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
