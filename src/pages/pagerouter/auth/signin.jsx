import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useToast } from '@/components/ToastContext';
import { getSession } from '@/lib/auth';
import { LogIn, AlertCircle } from 'lucide-react';

export default function SignIn({ session }) {
  const router = useRouter();
  const toast = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Logged in successfully!');
        window.location.href = '/pagerouter?loginSuccess=true';
      } else {
        setError(data.message || 'Login failed.');
        toast.error(data.message || 'Login failed.');
      }
    } catch (err) {
      console.error(err);
      setError('A network error occurred.');
      toast.error('A network error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-md border border-gray-200 p-8 rounded-3xl shadow-xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-36 h-36 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
            <LogIn className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-black font-outfit text-gray-900">
            Sign In
          </h2>
          <p className="text-xs text-gray-500">
            Choose your preferred sign-in method.
          </p>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-2 text-rose-600 text-xs font-semibold">
            <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. kero"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider block">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition outline-none text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition shadow-lg shadow-indigo-100 cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In with Password'}
          </button>
        </form>

        <div className="text-center">
          <span className="text-xs text-gray-500">
            Don't have an account?{' '}
            <Link href="/pagerouter/auth/signup" className="text-indigo-600 hover:underline font-semibold">
              Sign Up
            </Link>
          </span>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="border-t border-gray-200 w-full"></div>
          <span className="absolute bg-white px-3 text-[10px] uppercase font-bold text-gray-400 tracking-widest">
            OAuth Providers
          </span>
        </div>

        {/* Real OAuth Sign Ins */}
        <div className="grid grid-cols-3 gap-3">
          <a
            href="/api/auth/github"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
            title="Sign in with GitHub (Real)"
          >
            {/* Inline GitHub SVG */}
            <svg className="w-5 h-5 text-gray-900" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            <span className="text-[10px] font-semibold text-gray-700">GitHub</span>
          </a>
          <a
            href="/api/auth/google"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
            title="Sign in with Google (Real)"
          >
            {/* Inline Google SVG */}
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <span className="text-[10px] font-semibold text-gray-700">Google</span>
          </a>
          <a
            href="/api/auth/facebook"
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition cursor-pointer"
            title="Sign in with Facebook (Real)"
          >
            {/* Inline Facebook SVG */}
            <svg className="w-5 h-5 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span className="text-[10px] font-semibold text-gray-700">Facebook</span>
          </a>
        </div>

        {/* Mock/Developer Login Option */}
        <div className="mt-6 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-3">
          <div className="flex items-center gap-2 text-indigo-800">
            {/* Inline Shield SVG */}
            <svg className="w-4 h-4 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <span className="text-xs font-bold uppercase tracking-wider">Developer Mock Login</span>
          </div>
          <p className="text-[10px] text-indigo-600 leading-relaxed">
            Click any button below to instantly sign in with a simulated, pre-authorized session (no configuration needed).
          </p>
          <div className="grid grid-cols-3 gap-2">
            <a
              href="/api/auth/mock?provider=github"
              className="py-1.5 px-2 text-center rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[9px] transition cursor-pointer"
            >
              Mock GitHub
            </a>
            <a
              href="/api/auth/mock?provider=google"
              className="py-1.5 px-2 text-center rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[9px] transition cursor-pointer"
            >
              Mock Google
            </a>
            <a
              href="/api/auth/mock?provider=facebook"
              className="py-1.5 px-2 text-center rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[9px] transition cursor-pointer"
            >
              Mock FB
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = getSession(context.req);
  if (session) {
    return {
      redirect: {
        destination: '/pagerouter',
        permanent: false,
      },
    };
  }
  return { props: {} };
}
