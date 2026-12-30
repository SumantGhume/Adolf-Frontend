import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Cpu, Factory, Hospital, Home, ShoppingBag, Wind } from 'lucide-react';

const SECTORS = [
  {
    sector: 'CNC & Heavy Manufacturing',
    cardUsed: '3-Phase Servo Control Card',
    quote:
      'Inrush vs. error current differentiation stops nuisance tripping during spindle startups while maintaining Class 0.5 metering.',
    badge: '400V 3-PHASE',
    icon: Factory,
  },
  {
    sector: 'Medical & Diagnostic Labs',
    cardUsed: '1-Phase & 3-Phase Servo Cards',
    quote:
      'Password-protected calibration and non-volatile error logs keep CT, X-ray, and lab analyzers safely inside tight voltage tolerances.',
    badge: 'CLASS 0.5',
    icon: Hospital,
  },
  {
    sector: 'Automated Vending OEMs',
    cardUsed: 'Vending Machine Control Card',
    quote:
      'Integrated 85–265V supply, 4 motor feedback channels, coin rejection on low battery, and EEPROM retention cut field failures.',
    badge: '4-CH EEPROM',
    icon: ShoppingBag,
  },
  {
    sector: 'Commercial HVAC & Chillers',
    cardUsed: 'SCVS1-DC & 7-Step AVR',
    quote:
      'Overload auto-on prohibition and 90V–440V wide-range relay control protect compressors across severe rural and industrial swings.',
    badge: '90V–440V',
    icon: Wind,
  },
  {
    sector: 'Residential Mainline Guards',
    cardUsed: 'Home Protector Hi-Low Cut-Off',
    quote:
      '270V Hi-cut, 170V Low-cut with 5V hysteresis, bypass switch, and 10s/15s delay timer safeguard whole-home appliances effortlessly.',
    badge: '170V–270V',
    icon: Home,
  },
];

export default function SpotlightCarousel() {
  const [active, setActive] = useState(2);

  function prev() {
    setActive((curr) => (curr - 1 + SECTORS.length) % SECTORS.length);
  }

  function next() {
    setActive((curr) => (curr + 1) % SECTORS.length);
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-100/80 via-canvas to-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-amber">
            Field-Proven Reliability
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Engineered alongside OEMs &amp; panel builders
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            From high-kVA industrial CNC stabilizers to unmanned smart vending kiosks, our control
            cards power critical uptime across industries.
          </p>
        </div>

        {/* Spotlight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {SECTORS.map((item, idx) => {
            const Icon = item.icon;
            const isCenter = idx === active;
            return (
              <motion.button
                key={item.sector}
                type="button"
                onClick={() => setActive(idx)}
                animate={{
                  scale: isCenter ? 1.03 : 0.97,
                  opacity: isCenter ? 1 : 0.78,
                }}
                transition={{ duration: 0.25 }}
                className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-shadow ${
                  isCenter
                    ? 'border-pcb-amber bg-white shadow-xl shadow-slate-900/10 ring-1 ring-pcb-amber/30'
                    : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:opacity-100'
                } ${!isCenter ? 'hidden md:flex' : 'flex'}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isCenter
                          ? 'bg-navy-900 text-pcb-gold'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-sm font-extrabold text-navy-900">{item.sector}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">"{item.quote}"</p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3">
                  <Cpu className="h-3.5 w-3.5 shrink-0 text-pcb-amber" />
                  <span className="truncate font-mono text-[10px] font-semibold text-navy-900">
                    {item.cardUsed}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Circular Prev / Next Controls (matching Frame 21-24) */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous application spotlight"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-sm transition hover:border-pcb-amber hover:text-pcb-amber"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {SECTORS.map((s, idx) => (
              <button
                key={s.sector}
                type="button"
                aria-label={`Select ${s.sector}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === active ? 'w-6 bg-pcb-amber' : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next application spotlight"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 shadow-sm transition hover:border-pcb-amber hover:text-pcb-amber"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
