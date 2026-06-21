import { getSession } from '@/lib/auth';
import { connectToDatabase } from '@/lib/db';
import Product from '@/models/Product';
import ProductForm from '@/components/ProductForm';

export default function EditProductPage({ session, product }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ProductForm initialData={product} />
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = getSession(context.req);

  // Redirect to signin if not authenticated
  if (!session) {
    return {
      redirect: {
        destination: '/pagerouter/auth/signin',
        permanent: false,
      },
    };
  }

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
    console.error('Fetch edit product error:', error);
    return {
      notFound: true,
    };
  }
}
