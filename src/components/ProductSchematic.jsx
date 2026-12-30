/**
 * Precision PCB blueprint SVG rendered when a product has no uploaded photos yet,
 * ensuring industrial polish and zero broken image states.
 */
export default function ProductSchematic({ category = '', title = '' }) {
  const code = category.includes('Three Phase')
    ? 'SCVS-3P // CLASS 0.5'
    : category.includes('Single Phase')
      ? 'SCVS-1P // TRUE-RMS'
      : category.includes('AVR')
        ? 'AVR-7S5R // 90-440V'
        : category.includes('Vending')
          ? 'VMC-4CH // EEPROM'
          : 'HP-HL // 170-270V';

  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-900 flex flex-col justify-between p-5 select-none">
      {/* Subtle PCB dot matrix */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(245, 158, 11, 0.35) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Circuit trace SVG */}
      <svg
        viewBox="0 0 360 200"
        className="absolute inset-0 h-full w-full opacity-55"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 40 H95 L118 63 H220 L245 38 H330"
          stroke="#F59E0B"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
        <path
          d="M20 155 H78 L104 129 H248 L272 153 H340"
          stroke="#38BDF8"
          strokeWidth="1.2"
          strokeOpacity="0.35"
        />
        <path
          d="M140 63 V129 M180 63 V129 M220 63 V129"
          stroke="#F59E0B"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        {/* IC Microcontroller Package */}
        <rect
          x="128"
          y="72"
          width="104"
          height="52"
          rx="4"
          fill="#0F172A"
          stroke="#F59E0B"
          strokeWidth="1.5"
        />
        <circle cx="140" cy="84" r="3" fill="#F59E0B" />
        <circle cx="95" cy="40" r="3.5" fill="#0B1220" stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="245" cy="38" r="3.5" fill="#0B1220" stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="104" cy="129" r="3.5" fill="#0B1220" stroke="#38BDF8" strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded border border-pcb-gold/40 bg-navy-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-pcb-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-pcb-gold animate-pulse" />
          {code}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          ADOLF PCB REV 4.2
        </span>
      </div>

      <div className="relative z-10 mt-auto pt-8">
        <div className="rounded-lg border border-slate-700/70 bg-navy-950/85 px-3.5 py-2.5 backdrop-blur-sm">
          <p className="font-mono text-[11px] text-pcb-gold">MCU HARDWARE ARCHITECTURE</p>
          <p className="mt-0.5 truncate text-xs font-medium text-slate-200">{title}</p>
        </div>
      </div>
    </div>
  );
}
