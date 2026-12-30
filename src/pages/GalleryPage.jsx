import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Expand, Layers } from 'lucide-react';
import api from '../api/axios';
import ImageLightbox from '../components/ImageLightbox';

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    api
      .get('/api/gallery')
      .then((res) => setItems(res.data.items || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((item) => item.category).filter(Boolean)));
    return ['All', ...cats];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div className="min-h-screen bg-canvas">
      <section className="relative bg-navy-900 py-14 text-white">
        <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
            Hardware &amp; Field Showcase
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Engineering &amp; PCB Gallery
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Explore close-up PCB assemblies, Class 0.5 metering panels, stabilizer cabinets, and
            vending controller integrations managed live from our Admin Portal.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-navy-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Camera className="mx-auto h-10 w-10 text-slate-300" />
            <h2 className="mt-3 text-base font-bold text-navy-900">
              Gallery photos are uploaded from the Admin Portal
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Log in to <code className="font-mono">/admin</code> to upload PCB assemblies, testing
              benches, and field installation photos directly to Cloudinary.
            </p>
          </div>
        ) : (
          <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                onClick={() => {
                  setActiveIndex(idx);
                  setLightboxOpen(true);
                }}
                className="group relative break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-pcb-amber/60 hover:shadow-lg"
              >
                <div className="relative overflow-hidden bg-navy-900">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-navy-950/75 text-white opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-4">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-pcb-amber">
                    <Layers className="h-3 w-3" />
                    {item.category}
                  </span>
                  <h3 className="mt-1 text-sm font-bold text-navy-900">{item.title}</h3>
                  {item.caption && (
                    <p className="mt-1 text-xs text-slate-600">{item.caption}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      <ImageLightbox
        images={filteredItems}
        activeIndex={activeIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
