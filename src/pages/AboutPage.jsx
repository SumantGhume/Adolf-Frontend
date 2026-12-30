import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, CheckCircle2, Cpu, ShieldCheck, Zap } from 'lucide-react';

const PILLARS = [
  {
    title: 'Precision-First Engineering',
    desc: 'Every servo card and home protector is built around True-RMS Class 0.5 metering and deterministic microcontroller protection.',
    icon: Cpu,
  },
  {
    title: 'Built for Real-World Grids',
    desc: 'Tested across extreme voltage sags (90V), high surges (440V), and inductive motor inrush profiles without false trips.',
    icon: Zap,
  },
  {
    title: 'Long-Term OEM Partnerships',
    desc: 'True to our motto — "Together.... we can go miles" — we support stabilizer and vending OEMs with consistent supply and firmware refinements.',
    icon: Award,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <section className="relative bg-navy-900 py-16 text-white">
        <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
            About ADOLF Solutions
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Together.... we can go miles
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            ADOLF Solutions is an industrial electronics and power-control engineering company
            focused on designing reliable, field-configurable control cards for voltage
            stabilization, automated vending systems, and residential electrical protection.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              Modernizing Critical Power Electronics
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Industrial machinery, medical equipment, and commercial infrastructure rely on clean,
              stable voltage. Traditional analog control boards suffer from potentiometer drift,
              blind overload tripping during motor startup, and zero diagnostic history.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              ADOLF Solutions solves these field challenges with microcontroller-driven control
              cards featuring digital calibration, password protection, inrush vs. error current
              discrimination, and persistent error logging — empowering OEMs to deliver superior
              stabilizers and automation hardware.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'Class 0.5 Digital Voltmeters & Ammeters',
                '3-Phase & 1-Phase Servo Controllers',
                '7-Step / 5-Relay Wide-Range AVRs',
                '4-Channel EEPROM Vending Controllers',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2 text-xs font-semibold text-navy-900 sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-4 lg:col-span-5">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-pcb-amber">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-navy-900">{pillar.title}</h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-7 w-7 text-pcb-amber shrink-0" />
            <div>
              <h3 className="text-base font-extrabold text-navy-900">
                Explore Our Standard Control Card Portfolio
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                Compare technical specifications across all 6 core product lines.
              </p>
            </div>
          </div>
          <Link
            to="/control-cards"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-xs font-bold text-white transition hover:bg-pcb-amber sm:text-sm"
          >
            View Control Cards
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
