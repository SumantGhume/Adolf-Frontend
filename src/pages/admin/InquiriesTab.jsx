import { useState } from 'react';
import toast from 'react-hot-toast';
import { Check, Inbox, Mail, MessageSquare, Phone, Trash2 } from 'lucide-react';
import api from '../../api/axios';

export default function InquiriesTab({ inquiries, onRefresh }) {
  const [filter, setFilter] = useState('all');
  const [busyId, setBusyId] = useState(null);

  const filtered = inquiries.filter((inq) => {
    if (filter === 'unread') return !inq.isRead;
    if (filter === 'read') return inq.isRead;
    return true;
  });

  async function handleToggleRead(inquiry) {
    setBusyId(inquiry._id);
    try {
      await api.patch(`/api/inquiries/${inquiry._id}`, { isRead: !inquiry.isRead });
      toast.success(inquiry.isRead ? 'Marked as unread.' : 'Marked as read.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update inquiry status.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this customer inquiry permanently?')) return;
    setBusyId(id);
    try {
      await api.delete(`/api/inquiries/${id}`);
      toast.success('Inquiry deleted.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete inquiry.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Customer &amp; OEM Inquiries</h2>
          <p className="text-xs text-slate-500">
            Review quote requests submitted from the public Contact page.
          </p>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 self-start">
          {['all', 'unread', 'read'].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilter(mode)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                filter === mode
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <Inbox className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-bold text-navy-900">No inquiries in this view</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => (
            <div
              key={inq._id}
              className={`rounded-2xl border bg-white p-5 shadow-sm transition ${
                inq.isRead ? 'border-slate-200' : 'border-pcb-amber/60 ring-1 ring-pcb-amber/20'
              }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    {!inq.isRead && (
                      <span className="rounded bg-pcb-amber px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-white">
                        NEW
                      </span>
                    )}
                    <h3 className="text-base font-extrabold text-navy-900">{inq.name}</h3>
                    {inq.company && (
                      <span className="text-xs font-semibold text-slate-500">
                        • {inq.company}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 font-mono text-xs font-semibold text-pcb-amber">
                    Product: {inq.productOfInterest || 'General Inquiry'}
                  </p>

                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {inq.message}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <a
                      href={`tel:${inq.phone}`}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold text-navy-900 hover:text-pcb-amber"
                    >
                      <Phone className="h-3.5 w-3.5 text-pcb-amber" />
                      {inq.phone}
                    </a>
                    {inq.email && (
                      <a
                        href={`mailto:${inq.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-pcb-amber"
                      >
                        <Mail className="h-3.5 w-3.5 text-slate-400" />
                        {inq.email}
                      </a>
                    )}
                    <span className="font-mono text-[11px] text-slate-400">
                      {new Date(inq.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={`https://wa.me/${inq.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
                      `Hello ${inq.name}, thank you for contacting ADOLF Solutions regarding ${inq.productOfInterest}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700 transition"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <button
                    type="button"
                    disabled={busyId === inq._id}
                    onClick={() => handleToggleRead(inq)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 hover:border-pcb-amber transition"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {inq.isRead ? 'Mark Unread' : 'Mark Read'}
                  </button>
                  <button
                    type="button"
                    disabled={busyId === inq._id}
                    onClick={() => handleDelete(inq._id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
