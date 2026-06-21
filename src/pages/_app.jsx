import '../styles/globals.css';
import { ToastProvider } from '@/components/ToastContext';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ShoppingBag, ArrowRightLeft, LogOut, LogIn, UserPlus } from 'lucide-react';

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const session = pageProps.session;

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/signout', { method: 'POST' });
      if (res.ok) {
        window.location.href = '/pagerouter?logoutSuccess=true';
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col antialiased">
        {/* Page Router Header */}
        <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/80 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-6">
                <Link href="/pagerouter" className="flex items-center gap-2 text-xl font-bold text-indigo-600 hover:opacity-90 transition">
                  <ShoppingBag className="w-6 h-6" />
                  <span>
                    Kero Store{' '}
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 tracking-wider font-semibold font-mono">
                      Pages
                    </span>
                  </span>
                </Link>
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center gap-4">
                {/* Switch to App Router */}
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition border border-gray-200 cursor-pointer"
                >
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>App Router</span>
                </Link>

                {session ? (
                  <div className="flex items-center gap-3.5 pl-3 border-l border-gray-200">
                    <div className="flex items-center gap-2">
                      {session.image ? (
                        <img
                          src={session.image}
                          alt={session.username}
                          className="w-7 h-7 rounded-full border border-gray-200"
                        />
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center font-bold text-xs uppercase">
                          {session.username[0]}
                        </div>
                      )}
                      <span className="text-xs font-semibold text-gray-700 hidden sm:inline">
                        Hi, {session.username}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Logout</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
                    <Link
                      href="/pagerouter/auth/signin"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition cursor-pointer"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Sign In</span>
                    </Link>
                    <Link
                      href="/pagerouter/auth/signup"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition cursor-pointer shadow-sm"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Sign Up</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content Shell */}
        <main className="flex-1">
          <Component {...pageProps} />
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white py-6">
          <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Kero Store. Built with Page Router & App Router.
          </div>
        </footer>
      </div>
    </ToastProvider>
  );
}
