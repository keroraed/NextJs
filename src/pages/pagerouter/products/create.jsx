import { getSession } from '@/lib/auth';
import ProductForm from '@/components/ProductForm';

export default function CreateProductPage({ session }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ProductForm />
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

  return {
    props: {
      session,
    },
  };
}
