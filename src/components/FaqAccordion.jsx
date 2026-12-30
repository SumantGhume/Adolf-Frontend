import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../utils/whatsapp';

const FAQS = [
  {
    q: 'How does Inrush vs. Error Current Differentiation protect machinery?',
    a: 'Motors, transformers, and compressors draw momentary high starting currents. Our 3-Phase Servo Control Card analyzes current duration and profile to allow harmless inrush surges while immediately tripping on sustained overload faults — and even retains overload state retrieval after power-off.',
  },
  {
    q: 'Can voltage thresholds and calibration settings be locked against tampering?',
    a: 'Yes. Both our 3-Phase and Single-Phase Servo Control Cards support password-protected setup menus, auto-scaling, and digital calibration so site operators cannot alter HVI, LVI, HVO, LVO, or overload trip points without authorization.',
  },
  {
    q: 'What makes the SCVS1-DC different from standard AC motor servo cards?',
    a: 'The SCVS1-DC directly drives 12V DC servo motors with adaptable high-speed correction, a 7-segment rolling display, configurable hysteresis/sensitivity, and strict prohibition of auto-on during overload conditions.',
  },
  {
    q: 'What input range and relay capacity does your AVR card support?',
    a: 'Our 7-Step, 5-Relay Automatic Voltage Regulator (AVR) operates across an ultra-wide 90V–440V AC input range with a dedicated cut-off relay and drives heavy-duty relays up to 2A / 100V.',
  },
  {
    q: 'How does the Vending Machine Control Card handle power cuts and low battery?',
    a: 'It integrates an 85–265V AC power stage with 7.4V 2S Lithium or 12V VRLA battery protection, up to 4 motor/feedback sensor channels, a 20x4 LCD, automatic coin acceptor rejection on low battery or empty stock, and EEPROM memory to retain stock and sales data on power failure.',
  },
  {
    q: 'Can ADOLF Solutions supply custom OEM firmware or bulk control card batches?',
    a: 'Yes. We partner with stabilizer manufacturers, vending OEMs, and panel builders to customize cut-off thresholds, timer delays, branding, and relay topologies in batch production.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-amber">
              Engineering Support
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Need wiring diagrams, kVA sizing guidance, or OEM batch pricing? Reach our
              engineering desk at{' '}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="font-semibold text-pcb-amber hover:underline"
              >
                {CONTACT_INFO.email}
              </a>{' '}
              or{' '}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-900 underline decoration-pcb-amber/60 underline-offset-2 hover:text-pcb-amber"
              >
                chat on WhatsApp
              </a>
              .
            </p>
          </div>

          {/* Right Expandable Accordion */}
          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-navy-900 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-pcb-amber' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
