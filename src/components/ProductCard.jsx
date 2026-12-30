import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  MessageSquare,
} from 'lucide-react';
import ProductSchematic from './ProductSchematic';
import ImageLightbox from './ImageLightbox';
import { getWhatsAppUrl } from '../utils/whatsapp';

export default function ProductCard({ product, index = 0 }) {
  // Sort primary image first while keeping overall admin ordering
  const images = [...(product.images || [])].sort((a, b) =>
    a.isPrimary === b.isPrimary ? 0 : a.isPrimary ? -1 : 1
  );

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const activeImage = images[activeIdx];

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.25) }}
        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-pcb-amber/50 hover:shadow-xl hover:shadow-slate-900/5"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Multi-image Gallery Slider */}
          <div className="relative flex flex-col border-b border-slate-200 bg-slate-950 lg:col-span-5 lg:border-b-0 lg:border-r">
            <div className="relative aspect-[16/11] w-full overflow-hidden lg:aspect-auto lg:min-h-[300px] lg:flex-1">
              {activeImage ? (
                <>
                  <img
                    src={activeImage.url}
                    alt={activeImage.caption || product.title}
                    onClick={() => setLightboxOpen(true)}
                    className="h-full w-full cursor-zoom-in object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen view"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-navy-950/75 text-white backdrop-blur-sm transition hover:border-pcb-gold hover:text-pcb-gold"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIdx((prev) => (prev - 1 + images.length) % images.length)
                        }
                        aria-label="Previous product image"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-navy-950/75 text-white backdrop-blur-sm hover:border-pcb-gold hover:text-pcb-gold transition"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIdx((prev) => (prev + 1) % images.length)}
                        aria-label="Next product image"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-navy-950/75 text-white backdrop-blur-sm hover:border-pcb-gold hover:text-pcb-gold transition"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <ProductSchematic category={product.category} title={product.title} />
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-800 bg-navy-900 px-3 py-2.5">
                {images.map((img, idx) => (
                  <button
                    key={img._id || idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative h-11 w-14 shrink-0 overflow-hidden rounded-md border transition ${
                      idx === activeIdx
                        ? 'border-pcb-gold ring-2 ring-pcb-gold/30'
                        : 'border-slate-700 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption || `${product.title} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Technical Specs */}
          <div className="flex flex-col justify-between p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="rounded-md border border-pcb-amber/30 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-pcb-amber">
                    {product.badge}
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
                {product.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {expanded ? product.fullDescription : product.shortDescription}
              </p>

              {product.fullDescription &&
                product.fullDescription !== product.shortDescription && (
                  <button
                    type="button"
                    onClick={() => setExpanded((prev) => !prev)}
                    className="mt-1.5 text-xs font-semibold text-pcb-amber hover:text-amber-700 transition"
                  >
                    {expanded ? 'Show concise summary' : 'Read full engineering overview'}
                  </button>
                )}

              {/* Technical Specs Grid */}
              {product.specs && product.specs.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Technical Specifications
                  </h3>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {product.specs.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-2"
                      >
                        <p className="text-[11px] font-medium text-slate-500">{spec.label}</p>
                        <p className="mt-0.5 font-mono text-xs font-semibold text-navy-900">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Bulleted Engineering Features */}
              {product.features && product.features.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Key Control &amp; Protection Capabilities
                  </h3>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {product.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pcb-amber" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppUrl(product.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-pcb-amber sm:text-sm"
              >
                <MessageSquare className="h-4 w-4 text-pcb-gold" />
                Get Technical Quote on WhatsApp
              </a>
              <Link
                to={`/contact?product=${encodeURIComponent(product.title)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-bold text-navy-900 transition hover:border-navy-900 hover:bg-slate-50 sm:text-sm"
              >
                <FileText className="h-4 w-4 text-slate-500" />
                Inquiry Form
              </Link>
            </div>
          </div>
        </div>
      </motion.article>

      <ImageLightbox
        images={images.map((img) => ({ ...img, title: product.title }))}
        activeIndex={activeIdx}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveIdx}
      />
    </>
  );
}
