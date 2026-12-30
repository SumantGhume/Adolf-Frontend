import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CircuitBoard,
  Code2,
  Cpu,
  Gauge,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const CAPABILITIES = [
  {
    title: 'Custom PCB Schematic & Layout',
    desc: 'Multi-layer industrial PCB engineering with generous creepage/clearance margins for high-voltage AC sensing, relay isolation, and EMI immunity.',
    icon: CircuitBoard,
  },
  {
    title: 'Embedded Microcontroller Firmware',
    desc: 'Deterministic C firmware featuring True-RMS sampling, zero-cross relay switching, PID/adaptive servo motor loops, and EEPROM persistence.',
    icon: Code2,
  },
  {
    title: 'Class 0.5 Metering & Calibration',
    desc: 'Software-calibrated voltage, current, and frequency measurement pipelines with password-protected field scaling and drift resistance.',
    icon: Gauge,
  },
  {
    title: 'OEM Prototyping & Batch Production',
    desc: 'Turnkey controller supply tailored to stabilizer manufacturers, vending kiosk OEMs, and industrial panel builders across India.',
    icon: Wrench,
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Requirement & Electrical Spec Freeze',
    detail: 'Define kVA range, input window (e.g. 90V–440V), motor/relay coil ratings, display type, and trip protections.',
  },
  {
    step: '02',
    title: 'Schematic Capture & Noise-Hardened PCB',
    detail: 'High-isolation sensing dividers, surge TVS clamping, SMPS power stages, and thermal trace sizing.',
  },
  {
    step: '03',
    title: 'Firmware Logic & Fault Matrix',
    detail: 'Implement HVI/LVI/HVO/LVO, inrush vs. error current discrimination, timers, and non-volatile error logs.',
  },
  {
    step: '04',
    title: 'Burn-In & Class 0.5 Bench Verification',
    detail: 'Every board undergoes variac sweep testing, relay load endurance, and calibrated digital meter verification.',
  },
  {
    step: '05',
    title: 'OEM Batch Delivery & Field Support',
    detail: 'Serialized production dispatch with wiring harness diagrams and direct engineering support.',
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <section className="relative bg-navy-900 py-14 text-white">
        <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
            Engineering Capabilities
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Custom PCB Design, Firmware &amp; OEM Manufacturing
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Beyond our standard catalog, ADOLF Solutions partners with OEMs to architect custom
            embedded power-control and automation electronics from concept to production.
          </p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-pcb-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-navy-900">{cap.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* QA Workflow Timeline */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-amber">
                Quality Assurance Workflow
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                5-Stage Industrial Validation Pipeline
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-pcb-amber" />
              100% Variac &amp; Calibration Tested
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="relative flex flex-col rounded-2xl border border-slate-200 bg-canvas p-5"
              >
                <span className="font-mono text-xs font-bold text-pcb-amber">
                  STAGE {item.step}
                </span>
                <h3 className="mt-2 text-sm font-extrabold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy-900 p-7 text-white sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Cpu className="mt-1 h-6 w-6 shrink-0 text-pcb-gold" />
              <div>
                <h3 className="text-lg font-extrabold">Have a Custom Controller Requirement?</h3>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Send your functional specification to our hardware &amp; firmware engineering desk.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-pcb-amber px-5 py-3 text-xs font-bold text-white transition hover:bg-amber-500 sm:text-sm"
            >
              Start OEM Discussion
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
