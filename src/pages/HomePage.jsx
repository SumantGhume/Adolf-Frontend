import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gauge,
  History,
  Lock,
  ShieldAlert,
  Sliders,
  Zap,
} from 'lucide-react';
import api from '../api/axios';
import HeroMarquee from '../components/HeroMarquee';
import SpotlightCarousel from '../components/SpotlightCarousel';
import FaqAccordion from '../components/FaqAccordion';
import ProductSchematic from '../components/ProductSchematic';

const TRUST_METRICS = [
  { label: 'Metering Accuracy', value: 'Class 0.5', sub: 'True-RMS Digital Meters' },
  { label: 'Phase Support', value: '1Ø & 3Ø', sub: 'Servo & Relay Topologies' },
  { label: 'Protection Matrix', value: 'Configurable', sub: 'HVI / LVI / OVL / Phase' },
  { label: 'Build Standard', value: 'Industrial', sub: '24/7 Continuous Duty' },
];

const TELEMETRY_MODES = {
  '3P': {
    label: '3-Phase SCVS',
    vin: '368.4 VAC',
    vout: '400.0 VAC',
    freq: '50.02 Hz',
    current: '42.6 A',
    status: 'PHASE SEQ OK // CLASS 0.5',
  },
  '1P': {
    label: '1-Phase Dual',
    vin: '194.2 VAC',
    vout: '230.0 VAC',
    freq: '49.98 Hz',
    current: '16.4 A',
    status: 'DUAL DISPLAY ACTIVE',
  },
  AVR: {
    label: '7-Step AVR',
    vin: '118.5 VAC',
    vout: '226.0 VAC',
    freq: '50.00 Hz',
    current: '11.2 A',
    status: 'TAP 5/7 ENGAGED (90–440V)',
  },
};

const BENTO_FAMILIES = [
  {
    pill: 'SERVO STABILIZERS',
    title: '3-Phase & 1-Phase SCVS',
    desc: 'True-RMS Class 0.5 metering, 12V DC & AC motor drives (SCVS1-DC), and zero-hunting correction.',
    category: 'Three Phase Servo',
    code: 'SCVS-3P / 1P',
    metric: '±1% REG',
    icon: Gauge,
  },
  {
    pill: 'WIDE-RANGE AVR',
    title: '7-Step, 5-Relay Regulation',
    desc: 'Handles extreme 90V–440V grid swings with dedicated cut-off stage and heavy-duty 2A / 100V relay drive.',
    category: 'AVR',
    code: 'AVR-7S5R',
    metric: '90V–440V',
    icon: Zap,
  },
  {
    pill: 'VENDING AUTOMATION',
    title: '4-Channel Vending Cards',
    desc: '85–265V integrated supply, 7.4V Li-Ion / 12V VRLA guard, 20x4 LCD, coin rejection & EEPROM memory.',
    category: 'Vending Controllers',
    code: 'VMC-4CH',
    metric: 'EEPROM SAFE',
    icon: Cpu,
  },
  {
    pill: 'RESIDENTIAL PROTECTION',
    title: 'Home Protector Hi-Low Cut',
    desc: '270VAC Hi-cut, 170VAC Low-cut, 5V hysteresis, bypass switch, Class 0.5 voltmeter & 10s/15s ON timer.',
    category: 'Home Protectors',
    code: 'HP-270/170',
    metric: '10S / 15S',
    icon: ShieldAlert,
  },
];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [inrushMode, setInrushMode] = useState('inrush');
  const [telemetryKey, setTelemetryKey] = useState('3P');

  useEffect(() => {
    api
      .get('/api/products')
      .then((res) => setProducts(res.data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 3);
  const activeTelemetry = TELEMETRY_MODES[telemetryKey];

  return (
    <div className="overflow-x-hidden">
      {/* 1. CENTERED HERO + AMBIENT PCB SKY + HORIZONTAL MARQUEE (Inspired by Video Frames 00-06) */}
      <section className="relative overflow-hidden bg-navy-900 pt-14 text-white sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-60" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[720px] -translate-x-1/2 rounded-full bg-pcb-amber/10 blur-3xl" />

        {/* Subtle Ambient Floating Engineering Nodes */}
        <motion.div
          animate={{ y: [0, -10, 0], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute left-[8%] top-20 hidden rounded-xl border border-pcb-gold/25 bg-navy-950/60 px-3 py-1.5 font-mono text-[10px] text-pcb-gold backdrop-blur-sm lg:block"
        >
          CLASS 0.5 // ±0.5%
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="pointer-events-none absolute right-[8%] top-28 hidden rounded-xl border border-sky-400/25 bg-navy-950/60 px-3 py-1.5 font-mono text-[10px] text-sky-300 backdrop-blur-sm lg:block"
        >
          90V–440V // 3Ø &amp; 1Ø
        </motion.div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-pcb-gold/30 bg-pcb-gold/10 px-4 py-1.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-pcb-gold animate-pulse" />
              <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-widest text-pcb-gold">
                Together.... we can go miles
              </span>
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Precision Control Card Solutions for{' '}
              <span className="text-pcb-gold">Critical Power</span> &amp; Automation
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
              Industrial-grade microcontroller cards for Servo Voltage Stabilizers, Wide-Range
              AVRs, Automated Vending Kiosks, and Mainline Home Protection Systems.
            </p>

            {/* Centered Pill CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/control-cards"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-pcb-gold hover:text-navy-950 sm:w-auto"
              >
                Explore Control Cards
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-600 bg-navy-800/80 px-7 py-3.5 text-sm font-bold text-white transition hover:border-pcb-gold hover:text-pcb-gold sm:w-auto"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Bottom-of-Hero Infinite Product Deck Marquee */}
        <HeroMarquee products={products} />

        {/* Smooth Transition Gradient into Light Canvas */}
        <div className="h-8 bg-gradient-to-b from-navy-900 to-navy-950/60" />
      </section>

      {/* 2. TRUST METRICS STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TRUST_METRICS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="border-l-2 border-pcb-amber pl-4"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {item.label}
                </p>
                <p className="mt-1 text-xl font-extrabold text-navy-900 sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{item.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CENTERED STATEMENT + ALTERNATING INTERACTIVE FEATURE SHOWCASE ROWS (Frames 06-13) */}
      <section className="bg-gradient-to-b from-slate-100/70 via-canvas to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
              We engineered how power control thinks, protects, and calibrates.
            </h2>
          </motion.div>

          {/* FEATURE ROW 1: Visual Left / Copy Right — Inrush vs Error Current Simulator */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl bg-navy-900 p-5 shadow-2xl sm:p-7">
                <div className="rounded-2xl border border-slate-700/80 bg-navy-950 p-5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <span className="font-mono text-xs font-semibold text-pcb-gold">
                      INRUSH vs. ERROR DISCRIMINATOR
                    </span>
                    <div className="flex rounded-lg bg-navy-900 p-1">
                      <button
                        type="button"
                        onClick={() => setInrushMode('inrush')}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                          inrushMode === 'inrush'
                            ? 'bg-emerald-500 text-navy-950'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Motor Inrush
                      </button>
                      <button
                        type="button"
                        onClick={() => setInrushMode('error')}
                        className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                          inrushMode === 'error'
                            ? 'bg-rose-500 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        True Overload
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-800 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-slate-400">MEASURED SPIKE</p>
                      <p className="mt-1 font-mono text-xl font-bold text-white">
                        {inrushMode === 'inrush' ? '148.0 A' : '118.5 A'}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        Duration: {inrushMode === 'inrush' ? '180 ms' : '> 4.2 sec'}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-slate-400">RELAY ACTION</p>
                      <p
                        className={`mt-1 font-mono text-sm font-extrabold ${
                          inrushMode === 'inrush' ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {inrushMode === 'inrush' ? 'HOLD ON // SAFE' : 'TRIP & LOGGED'}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        {inrushMode === 'inrush'
                          ? 'Transient ignored'
                          : 'Auto-on prohibited'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-xl border border-slate-800 bg-navy-900/70 px-3.5 py-2.5 font-mono text-[11px] text-slate-300">
                    {inrushMode === 'inrush'
                      ? 'LOG: Startup transformer magnetizing surge passed without nuisance trip.'
                      : 'LOG: Overload fault saved to non-volatile memory; retrieved after power off.'}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pcb-amber/30 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pcb-amber">
                <Activity className="h-3.5 w-3.5" />
                Intelligent Protection
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Stop nuisance trips without risking windings.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Standard overload relays trip blindly on motor startup. ADOLF Solutions analyzes
                current profile and duration to separate transient inrush from sustained overload
                errors.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm font-medium text-navy-900">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Inrush vs. sustained error current differentiation
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Overload state retrieval even after full power-off cycle
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Optional phase reversal &amp; single-phasing guard
                </li>
              </ul>
              <Link
                to="/control-cards?category=Three+Phase+Servo"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold text-white transition hover:bg-pcb-amber"
              >
                Explore 3-Phase Servo Card
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* FEATURE ROW 2: Copy Left / Visual Right — Interactive Class 0.5 Telemetry */}
          <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pcb-amber/30 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pcb-amber">
                <Gauge className="h-3.5 w-3.5" />
                Class 0.5 Metering
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Precision True-RMS telemetry built on-board.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Eliminate external panel meters and calibration potentiometer drift. Monitor Input
                Voltage, Output Voltage, Line Frequency, and Load Current with industrial Class 0.5
                accuracy.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm font-medium text-navy-900">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Dual digital display for Vin, Vout, Frequency &amp; Current
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Rolling 7-segment display mode on SCVS1-DC controllers
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Adaptable high-speed correction &amp; spike protection
                </li>
              </ul>
              <Link
                to="/control-cards?category=Single+Phase+Servo"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold text-white transition hover:bg-pcb-amber"
              >
                Explore Single Phase Cards
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="rounded-3xl bg-navy-900 p-5 shadow-2xl sm:p-7">
                <div className="rounded-2xl border border-slate-700/80 bg-navy-950 p-5 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <span className="font-mono text-xs font-semibold text-pcb-gold">
                      LIVE TELEMETRY PREVIEW
                    </span>
                    <div className="flex gap-1 rounded-lg bg-navy-900 p-1">
                      {Object.keys(TELEMETRY_MODES).map((k) => (
                        <button
                          key={k}
                          type="button"
                          onClick={() => setTelemetryKey(k)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                            telemetryKey === k
                              ? 'bg-pcb-amber text-white'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {TELEMETRY_MODES[k].label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-800 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-slate-400">INPUT (VIN)</p>
                      <p className="mt-1 font-mono text-xl font-bold text-white">
                        {activeTelemetry.vin}
                      </p>
                    </div>
                    <div className="rounded-xl border border-pcb-gold/40 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-pcb-gold">OUTPUT (VOUT)</p>
                      <p className="mt-1 font-mono text-xl font-bold text-pcb-gold">
                        {activeTelemetry.vout}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-slate-400">FREQUENCY</p>
                      <p className="mt-1 font-mono text-lg font-bold text-sky-400">
                        {activeTelemetry.freq}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-navy-900 p-3.5">
                      <p className="font-mono text-[10px] text-slate-400">LOAD CURRENT</p>
                      <p className="mt-1 font-mono text-lg font-bold text-emerald-400">
                        {activeTelemetry.current}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-navy-900/70 px-3.5 py-2.5 font-mono text-[11px]">
                    <span className="text-slate-400">MODE</span>
                    <span className="font-semibold text-emerald-400">{activeTelemetry.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* FEATURE ROW 3: Visual Left / Copy Right — Password Calibration & Error Logging */}
          <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl bg-navy-900 p-5 shadow-2xl sm:p-7">
                <div className="rounded-2xl border border-slate-700/80 bg-navy-950 p-5 text-white">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="flex items-center gap-2 font-mono text-xs font-semibold text-pcb-gold">
                      <History className="h-4 w-4" />
                      NON-VOLATILE DIAGNOSTICS &amp; LOCK
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                      <Lock className="h-3 w-3" /> PIN PROTECTED
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[11px]">
                    <div className="rounded-lg border border-slate-800 bg-navy-900 p-2.5">
                      <p className="text-[10px] text-slate-400">HVI / LVI</p>
                      <p className="mt-0.5 font-bold text-white">270V / 170V</p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-navy-900 p-2.5">
                      <p className="text-[10px] text-slate-400">HYSTERESIS</p>
                      <p className="mt-0.5 font-bold text-pcb-gold">5.0 VAC</p>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-navy-900 p-2.5">
                      <p className="text-[10px] text-slate-400">ON TIMER</p>
                      <p className="mt-0.5 font-bold text-sky-400">10s / 15s</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 font-mono text-[11px]">
                    {[
                      { code: 'LOG #01', event: 'OVERLOAD TRIP RETRIEVED', state: 'LOCKED' },
                      { code: 'LOG #02', event: 'HIGH CUT > 270VAC AUTO RESET', state: 'CLEARED' },
                      { code: 'EEPROM', event: 'VENDING STOCK & SALES SAVED', state: 'VERIFIED' },
                    ].map((row) => (
                      <div
                        key={row.code}
                        className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-900/75 px-3 py-2"
                      >
                        <span className="text-pcb-gold">{row.code}</span>
                        <span className="truncate px-2 text-slate-200">{row.event}</span>
                        <span className="text-emerald-400">{row.state}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-pcb-amber/30 bg-amber-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-pcb-amber">
                <Sliders className="h-3.5 w-3.5" />
                Configurable &amp; Tamper-Safe
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Full parameter control with built-in audit logs.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Every field threshold — HVI, LVI, HVO, LVO, OVL, sensitivity, hysteresis, and
                power-on timers — is digitally configurable and backed by non-volatile memory.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm font-medium text-navy-900">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Password-protected calibration &amp; auto-scaling setup
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  Persistent error log entry for rapid field troubleshooting
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-pcb-amber" />
                  EEPROM power-failure data retention on vending controllers
                </li>
              </ul>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold text-white transition hover:bg-pcb-amber"
              >
                Explore OEM &amp; QA Pipeline
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. 2x2 BENTO FORMAT GRID (Inspired by Video Frame 16) */}
      <section className="border-t border-slate-200 bg-slate-100/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              One engineering core, every power format.
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Select a product family to inspect multi-image galleries, Class 0.5 specs, and request
              OEM quotes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {BENTO_FAMILIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <Link
                    to={`/control-cards?category=${encodeURIComponent(item.category)}`}
                    className="group flex h-full flex-col justify-between gap-5 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-pcb-amber/60 hover:shadow-xl sm:flex-row sm:items-center sm:p-7"
                  >
                    <div className="flex-1">
                      <span className="inline-block rounded-full border border-pcb-amber/30 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-pcb-amber">
                        {item.pill}
                      </span>
                      <h3 className="mt-3 text-xl font-extrabold text-navy-900 group-hover:text-pcb-amber transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>

                    {/* Mini Embedded Dark PCB Card Preview */}
                    <div className="flex h-36 w-full shrink-0 flex-col justify-between rounded-2xl border border-slate-800 bg-navy-900 p-4 text-white sm:w-44">
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-pcb-gold" />
                        <span className="font-mono text-[10px] text-slate-400">{item.code}</span>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] text-slate-400">SPEC RATING</p>
                        <p className="font-mono text-sm font-extrabold text-pcb-gold">
                          {item.metric}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. LIVE FLAGSHIP PRODUCTS FROM MONGODB */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-amber">
                Live Production Lineup
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
                Flagship Control Cards
              </h2>
            </div>
            <Link
              to="/control-cards"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 transition hover:text-pcb-amber"
            >
              Browse All 6 Control Cards
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
                />
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {featuredProducts.map((product) => {
                const cover =
                  product.images?.find((img) => img.isPrimary) || product.images?.[0];
                return (
                  <Link
                    key={product._id}
                    to={`/control-cards?category=${encodeURIComponent(product.category)}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-canvas transition hover:border-pcb-amber/60 hover:shadow-lg"
                  >
                    <div className="h-48 w-full overflow-hidden bg-navy-900">
                      {cover ? (
                        <img
                          src={cover.url}
                          alt={product.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <ProductSchematic category={product.category} title={product.title} />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="font-mono text-[11px] font-semibold uppercase text-pcb-amber">
                          {product.badge || product.category}
                        </span>
                        <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold text-navy-900">
                          {product.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                          {product.shortDescription}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-1.5 border-t border-slate-200 pt-3 text-xs font-bold text-navy-900 group-hover:text-pcb-amber">
                        <CheckCircle2 className="h-3.5 w-3.5 text-pcb-amber" />
                        View Full Specs &amp; Gallery
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
              <p className="text-sm font-medium text-slate-600">
                No featured products loaded yet. Visit{' '}
                <Link to="/control-cards" className="font-bold text-pcb-amber underline">
                  Control Cards
                </Link>{' '}
                or add products in <Link to="/admin" className="font-bold underline">/admin</Link>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. INTERACTIVE APPLICATION SPOTLIGHT CAROUSEL (Frames 21-24) */}
      <SpotlightCarousel />

      {/* 7. SPLIT FAQ ACCORDION SECTION (Frame 25) */}
      <FaqAccordion />

      {/* 8. PRE-FOOTER VISUAL CTA BANNER (Frame 27) */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pcb-amber/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
            OEM &amp; Custom Engineering
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            How reliable power gets built.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Share your stabilizer kVA rating, AVR relay topology, or vending kiosk spec — together,
            we can go miles.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-pcb-gold hover:text-navy-950 sm:w-auto"
            >
              Request Technical Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/control-cards"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-600 bg-navy-800/80 px-7 py-3.5 text-sm font-bold text-white transition hover:border-pcb-gold hover:text-pcb-gold sm:w-auto"
            >
              Browse Catalog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
