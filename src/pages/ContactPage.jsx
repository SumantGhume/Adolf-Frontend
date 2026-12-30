import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, Mail, MessageSquare, Phone, Send } from 'lucide-react';
import api from '../api/axios';
import { CONTACT_INFO, getWhatsAppUrl } from '../utils/whatsapp';

const PRODUCT_OPTIONS = [
  'Three Phase Servo Controlled Voltage Stabilizer Control Card',
  'Single Phase Servo Controlled Voltage Stabilizer Control Card',
  'Adolf: 1-Phase 12V DC Motor Stabilizer Controller (SCVS1-DC)',
  'Automatic Voltage Regulator (AVR)',
  'Vending Machine Control Cards',
  'Home Protector (Hi-Low Cut-Off with Display Controller)',
  'Custom PCB / OEM Firmware Design',
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || PRODUCT_OPTIONS[0];

  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    productOfInterest: initialProduct,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const paramProduct = searchParams.get('product');
    if (paramProduct) {
      setForm((prev) => ({ ...prev, productOfInterest: paramProduct }));
    }
  }, [searchParams]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, phone number, and inquiry details.');
      return;
    }

    setSubmitting(true);
    try {
      await api.post('/api/inquiries', form);
      toast.success('Inquiry submitted! Our engineering desk will contact you shortly.');
      setSubmitted(true);
      setForm({
        name: '',
        company: '',
        phone: '',
        email: '',
        productOfInterest: PRODUCT_OPTIONS[0],
        message: '',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to submit inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-canvas">
      <section className="relative bg-navy-900 py-14 text-white">
        <div className="absolute inset-0 bg-dot-grid-dark bg-grid-24 opacity-50 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-pcb-gold">
            B2B &amp; OEM Engineering Desk
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Request Technical Quote or Consultation
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Submit your requirements directly to our engineering team or reach us instantly via
            WhatsApp for OEM pricing and wiring datasheets.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <div className="space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-navy-900">Direct Channels</h2>
              <p className="mt-1 text-xs text-slate-500">
                Fast technical support for OEM buyers and panel integrators.
              </p>

              <div className="mt-5 space-y-4">
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-pcb-amber"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-pcb-amber" />
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Phone</p>
                    <p className="font-mono text-sm font-bold text-navy-900">
                      {CONTACT_INFO.phone}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-pcb-amber"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-pcb-amber" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">Email</p>
                    <p className="break-all text-sm font-bold text-navy-900">
                      {CONTACT_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl(form.productOfInterest)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat on WhatsApp Engineering Desk
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="mt-4 text-xl font-extrabold text-navy-900">
                    Technical Inquiry Received
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Your inquiry has been logged in our engineering portal. We will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-pcb-amber transition"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rajesh Kulkarni"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Company / OEM Name
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="e.g. VoltCraft Power Systems"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                        Business Email
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="procurement@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Product / Service of Interest
                    </label>
                    <select
                      value={form.productOfInterest}
                      onChange={(e) => setForm({ ...form, productOfInterest: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {!PRODUCT_OPTIONS.includes(form.productOfInterest) && (
                        <option value={form.productOfInterest}>{form.productOfInterest}</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Technical Requirements / Quantity *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Specify stabilizer kVA, motor/relay voltage, required monthly quantity, or custom threshold notes..."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-navy-900 outline-none transition focus:border-pcb-amber focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pcb-amber px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-amber-600 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Submitting Inquiry...' : 'Submit Technical Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
