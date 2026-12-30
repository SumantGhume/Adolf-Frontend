import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/BrandLogo';

export default function AdminLoginPage() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Please enter both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      toast.success('Authenticated. Welcome to ADOLF Admin Portal.');
      navigate('/admin', { replace: true });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-navy-900 px-4 py-12 text-white">
      <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-pcb-gold transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Public Website
        </Link>

        <div className="rounded-2xl border border-slate-700/80 bg-navy-950/95 p-7 shadow-2xl sm:p-8">
          <div className="flex flex-col items-start gap-2">
            <BrandLogo theme="dark" size="lg" />
            <p className="font-mono text-[11px] uppercase tracking-wider text-pcb-gold">
              Admin Portal // Secure Engineering CMS
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@adolfsolutions.com"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-navy-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-pcb-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-700 bg-navy-900 px-3.5 py-2.5 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-pcb-gold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-pcb-amber px-4 py-3 text-sm font-bold text-white shadow-lg shadow-amber-900/20 transition hover:bg-amber-500 disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {submitting ? 'Signing In...' : 'Sign In to Admin Portal'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 border-t border-slate-800 pt-4 text-[11px] text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-pcb-gold" />
            <span>Protected by JWT &amp; bcryptjs authentication.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
