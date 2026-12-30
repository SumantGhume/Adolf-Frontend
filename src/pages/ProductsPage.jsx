import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Search, SlidersHorizontal } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';

const DEFAULT_CATEGORIES = [
  'All',
  'Three Phase Servo',
  'Single Phase Servo',
  'AVR',
  'Vending Controllers',
  'Home Protectors',
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setSelectedCategory(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    api
      .get('/api/products')
      .then((res) => {
        if (active) {
          setProducts(res.data.products || []);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || 'Unable to load control cards from server.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const dynamic = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    const merged = [...DEFAULT_CATEGORIES];
    dynamic.forEach((cat) => {
      if (!merged.includes(cat)) merged.push(cat);
    });
    return merged;
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.specs || []).some(
          (s) => s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
        );
      return matchesCat && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  function handleSelectCategory(cat) {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      {/* Page Banner */}
      <section className="relative bg-navy-900 py-14 text-white">
        <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
                ADOLF Hardware Catalog
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Precision Control Cards &amp; Protectors
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Production-proven microcontroller cards engineered for Servo Voltage Stabilizers,
                Automatic Voltage Regulators, Vending Machines, and Residential Cut-Offs.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-navy-800/80 px-3.5 py-2 font-mono text-xs text-slate-300 self-start">
              <Cpu className="h-4 w-4 text-pcb-gold" />
              <span>{products.length} Active Product Lines</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Search Bar */}
      <section className="sticky top-16 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Animated Framer Motion Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-slate-400" />
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className={`relative shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="categoryFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-navy-900"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search specs, SCVS, 90V-440V..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs font-medium text-navy-900 placeholder-slate-400 outline-none transition focus:border-pcb-amber focus:bg-white"
            />
          </div>
        </div>
      </section>

      {/* Product Listings */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading ? (
          <div className="space-y-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
            <p className="text-sm font-semibold text-rose-700">{error}</p>
            <p className="mt-1 text-xs text-rose-600">
              Verify that the backend server is running and <code className="font-mono">VITE_API_URL</code> is configured.
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Cpu className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-base font-bold text-navy-900">
              No control cards match this filter
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search query or switching to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleSelectCategory('All');
              }}
              className="mt-4 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-pcb-amber transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
