import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShieldCheck, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/control-cards', label: 'Control Cards' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHomeTop = pathname === '/' && !scrolled;

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 36);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isHomeTop
          ? 'border-b border-white/10 bg-navy-900/90 text-white backdrop-blur-md'
          : 'border-b border-slate-200/80 glass-nav text-navy-900 shadow-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex shrink-0 items-center transition-transform hover:scale-[1.02]">
          <BrandLogo theme={isHomeTop ? 'dark' : 'light'} size="md" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? isHomeTop
                      ? 'bg-white/15 text-white'
                      : 'bg-navy-900 text-white'
                    : isHomeTop
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Pill Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            to="/admin"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              isHomeTop
                ? 'border-white/20 bg-white/5 text-slate-200 hover:border-pcb-gold hover:text-pcb-gold'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-navy-900'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-pcb-amber" />
            Admin
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-pcb-amber px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-amber-500"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden ${
            isHomeTop
              ? 'border-white/20 bg-white/5 text-white'
              : 'border-slate-200 bg-white text-navy-900'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-200 bg-white text-navy-900 lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3">
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full border border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-slate-700"
                >
                  Admin Portal
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-full bg-pcb-amber px-3 py-2.5 text-center text-xs font-bold text-white"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
