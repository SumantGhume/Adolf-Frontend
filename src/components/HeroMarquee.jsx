import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FALLBACK_DECK = [
  {
    code: 'SCVS-3P // CLASS 0.5',
    title: 'THREE PHASE SERVO',
    subtitle: 'Inrush vs. Error Differentiation • Phase Reverse Guard • Error Logs',
    category: 'Three Phase Servo',
    metric: '400V ±1%',
    accent: 'from-navy-950 via-navy-900 to-slate-900',
    badgeClass: 'border-pcb-gold/40 bg-pcb-gold/15 text-pcb-gold',
  },
  {
    code: 'SCVS-1P // DUAL RMS',
    title: 'SINGLE PHASE SERVO',
    subtitle: 'Dual Display: Vin, Vout, Frequency & Current • Class 0.5 Metering',
    category: 'Single Phase Servo',
    metric: '230V ±1%',
    accent: 'from-slate-900 via-navy-900 to-navy-950',
    badgeClass: 'border-sky-400/40 bg-sky-400/15 text-sky-300',
  },
  {
    code: 'SCVS1-DC // 12V MOTOR',
    title: '1-PHASE 12V DC CARD',
    subtitle: 'Overload Auto-On Prohibition • 7-Segment Rolling Display • High-Speed',
    category: 'Single Phase Servo',
    metric: '12V DC',
    accent: 'from-navy-950 via-slate-900 to-navy-800',
    badgeClass: 'border-amber-400/40 bg-amber-400/15 text-amber-300',
  },
  {
    code: 'AVR-7S5R // WIDE RANGE',
    title: '7-STEP 5-RELAY AVR',
    subtitle: '90V–440V Ultra-Wide Regulation • Heavy-Duty Relays up to 2A / 100V',
    category: 'AVR',
    metric: '90–440V',
    accent: 'from-slate-950 via-navy-900 to-slate-800',
    badgeClass: 'border-emerald-400/40 bg-emerald-400/15 text-emerald-300',
  },
  {
    code: 'VMC-4CH // EEPROM',
    title: 'VENDING CONTROLLER',
    subtitle: '85–265V Integrated Power • 7.4V Li-Ion / 12V VRLA • 20x4 LCD',
    category: 'Vending Controllers',
    metric: '4 CHANNELS',
    accent: 'from-navy-900 via-navy-950 to-slate-900',
    badgeClass: 'border-pcb-gold/40 bg-pcb-gold/15 text-pcb-gold',
  },
  {
    code: 'HP-HL // 170V-270V',
    title: 'HOME PROTECTOR',
    subtitle: '270V Hi-Cut / 170V Low-Cut • 5V Hysteresis • 10s/15s ON Timer',
    category: 'Home Protectors',
    metric: 'CLASS 0.5',
    accent: 'from-slate-900 via-navy-950 to-navy-900',
    badgeClass: 'border-sky-400/40 bg-sky-400/15 text-sky-300',
  },
];

export default function HeroMarquee({ products = [] }) {
  // Enrich fallback cards with live Cloudinary primary images if uploaded in Admin Portal
  const cards = FALLBACK_DECK.map((deckItem, idx) => {
    const matched = products.find(
      (p) =>
        p.category === deckItem.category &&
        (idx !== 2 || p.title.toLowerCase().includes('scvs1-dc'))
    );
    const coverUrl =
      matched?.images?.find((img) => img.isPrimary)?.url || matched?.images?.[0]?.url || null;

    return {
      ...deckItem,
      coverUrl,
    };
  });

  // Duplicate list once for seamless infinite loop
  const track = [...cards, ...cards];

  return (
    <div className="relative mt-10 w-full overflow-hidden pb-2">
      {/* Soft side fades on desktop */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-navy-900 to-transparent sm:block" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-navy-900 to-transparent sm:block" />

      <div className="flex w-max animate-marquee gap-4 px-4 sm:gap-5">
        {track.map((card, index) => (
          <Link
            key={`${card.code}-${index}`}
            to={`/control-cards?category=${encodeURIComponent(card.category)}`}
            className={`group relative flex h-48 w-[270px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-br ${card.accent} p-5 shadow-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-pcb-gold/70 sm:h-52 sm:w-[320px]`}
          >
            {card.coverUrl && (
              <img
                src={card.coverUrl}
                alt={card.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 transition duration-500 group-hover:scale-105 group-hover:opacity-35"
              />
            )}

            {/* Subtle PCB Grid Pattern */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(245, 158, 11, 0.45) 1px, transparent 1px)',
                backgroundSize: '16px 16px',
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${card.badgeClass}`}
              >
                {card.code}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition group-hover:border-pcb-gold group-hover:bg-pcb-gold group-hover:text-navy-950">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="relative z-10 my-auto pt-3">
              <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {card.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-slate-300">
                {card.subtitle}
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                ADOLF HARDWARE
              </span>
              <span className="font-mono text-xs font-bold text-pcb-gold">{card.metric}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
