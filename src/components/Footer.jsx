import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageSquare, Phone } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '../utils/whatsapp';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-navy-950 text-slate-300">
      <div className="pointer-events-none absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-35" />

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
        {/* Giant Watermark Brand Header inspired by modern editorial footers */}
        <div className="select-none overflow-hidden pb-6">
          <p className="text-center font-sans text-[15vw] font-extrabold leading-none tracking-tighter text-white/[0.06] sm:text-[110px] md:text-[148px] lg:text-[180px]">
            ADOLF
          </p>
        </div>

        <div className="border-t border-slate-800/90 pt-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <div>
              <Link to="/" className="inline-block">
                <BrandLogo theme="dark" size="lg" />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Precision microcontroller-based power control cards, Class 0.5 metering servo
                stabilizer electronics, AVRs, vending controllers, and residential protection
                systems.
              </p>
            </div>

            {/* Product Lines */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Control Cards
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link
                    to="/control-cards?category=Three+Phase+Servo"
                    className="transition-colors hover:text-pcb-gold"
                  >
                    3-Phase Servo Control Cards
                  </Link>
                </li>
                <li>
                  <Link
                    to="/control-cards?category=Single+Phase+Servo"
                    className="transition-colors hover:text-pcb-gold"
                  >
                    1-Phase &amp; SCVS1-DC Controllers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/control-cards?category=AVR"
                    className="transition-colors hover:text-pcb-gold"
                  >
                    7-Step 5-Relay AVR (90V–440V)
                  </Link>
                </li>
                <li>
                  <Link
                    to="/control-cards?category=Vending+Controllers"
                    className="transition-colors hover:text-pcb-gold"
                  >
                    Vending Machine Control Cards
                  </Link>
                </li>
                <li>
                  <Link
                    to="/control-cards?category=Home+Protectors"
                    className="transition-colors hover:text-pcb-gold"
                  >
                    Home Protector Hi-Low Cut-Off
                  </Link>
                </li>
              </ul>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Company &amp; Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/control-cards" className="transition-colors hover:text-pcb-gold">
                    Full Product Catalog
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="transition-colors hover:text-pcb-gold">
                    PCB &amp; Field Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="transition-colors hover:text-pcb-gold">
                    Custom PCB &amp; Firmware
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-pcb-gold">
                    About ADOLF Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-pcb-gold">
                    Request Technical Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Direct Engineering Desk */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Direct Engineering Desk
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-pcb-gold"
                >
                  <Phone className="h-4 w-4 shrink-0 text-pcb-gold" />
                  <span className="font-mono text-xs">{CONTACT_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-pcb-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-pcb-gold" />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-pcb-gold/40 bg-pcb-gold/10 px-4 py-2 text-xs font-semibold text-pcb-gold transition hover:bg-pcb-gold hover:text-navy-950"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  WhatsApp Engineering
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} ADOLF Solutions. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-slate-400">
              CLASS 0.5 METERING STANDARD
            </span>
            <Link to="/admin/login" className="text-slate-400 transition-colors hover:text-pcb-gold">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
