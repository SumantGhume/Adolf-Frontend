import { useState } from 'react';
import toast from 'react-hot-toast';
import { Edit3, Plus, Star, Trash2, X } from 'lucide-react';
import api from '../../api/axios';

const CATEGORY_PRESETS = [
  'Three Phase Servo',
  'Single Phase Servo',
  'AVR',
  'Vending Controllers',
  'Home Protectors',
  'Custom Controllers',
];

const EMPTY_PRODUCT = {
  title: '',
  slug: '',
  category: 'Three Phase Servo',
  badge: 'Industrial Grade',
  shortDescription: '',
  fullDescription: '',
  specs: [{ label: '', value: '' }],
  features: [''],
  featured: true,
  order: 0,
};

export default function ProductManagerTab({ products, onRefresh }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...EMPTY_PRODUCT,
      order: products.length + 1,
    });
    setModalOpen(true);
  }

  function openEdit(product) {
    setEditingId(product._id);
    setForm({
      title: product.title || '',
      slug: product.slug || '',
      category: product.category || 'Three Phase Servo',
      badge: product.badge || '',
      shortDescription: product.shortDescription || '',
      fullDescription: product.fullDescription || '',
      specs:
        product.specs && product.specs.length > 0
          ? product.specs.map((s) => ({ label: s.label, value: s.value }))
          : [{ label: '', value: '' }],
      features:
        product.features && product.features.length > 0 ? [...product.features] : [''],
      featured: Boolean(product.featured),
      order: Number(product.order || 0),
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);

    const payload = {
      ...form,
      specs: form.specs.filter((s) => s.label.trim() && s.value.trim()),
      features: form.features.map((f) => f.trim()).filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/api/products/${editingId}`, payload);
        toast.success('Product specification updated.');
      } else {
        await api.post('/api/products', payload);
        toast.success('New product created.');
      }
      setModalOpen(false);
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product) {
    if (!window.confirm(`Delete "${product.title}" and all its Cloudinary images?`)) {
      return;
    }

    setDeletingId(product._id);
    try {
      await api.delete(`/api/products/${product._id}`);
      toast.success('Product deleted.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete product.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-extrabold text-navy-900">Products &amp; Technical Specs</h2>
          <p className="text-xs text-slate-500">
            Create, edit, reorder, or remove control card entries synced live to the catalog.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-pcb-amber px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-amber-600"
        >
          <Plus className="h-4 w-4" />
          Add Control Card
        </button>
      </div>

      {/* Product List */}
      <div className="mt-6 space-y-3">
        {products.map((product) => {
          const primaryImg =
            product.images?.find((img) => img.isPrimary) || product.images?.[0];
          return (
            <div
              key={product._id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-navy-900 flex items-center justify-center">
                  {primaryImg ? (
                    <img
                      src={primaryImg.url}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-[10px] text-pcb-gold">NO IMG</span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700">
                      {product.category}
                    </span>
                    {product.featured && (
                      <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-pcb-amber">
                        <Star className="h-3 w-3 fill-pcb-amber" />
                        Featured
                      </span>
                    )}
                    <span className="font-mono text-[10px] text-slate-400">
                      {product.images?.length || 0} images • {product.specs?.length || 0} specs
                    </span>
                  </div>
                  <h3 className="mt-1 truncate text-sm font-extrabold text-navy-900">
                    {product.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                    {product.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(product)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-navy-900 hover:border-pcb-amber hover:bg-amber-50 transition"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  disabled={deletingId === product._id}
                  onClick={() => handleDelete(product)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-lg font-extrabold text-navy-900">
                {editingId ? 'Edit Control Card' : 'Add New Control Card'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600">
                    URL Slug (auto if blank)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="e.g. three-phase-servo-card"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs outline-none focus:border-pcb-amber"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                  >
                    {CATEGORY_PRESETS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600">
                    Highlight Badge
                  </label>
                  <input
                    type="text"
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Class 0.5 Metering"
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                  />
                </div>
                <div className="flex items-end gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold uppercase text-slate-600">
                      Order
                    </label>
                    <input
                      type="number"
                      value={form.order}
                      onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                    />
                  </div>
                  <label className="mb-2 flex items-center gap-2 text-xs font-bold text-navy-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="h-4 w-4 accent-pcb-amber"
                    />
                    Featured
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">
                  Short Description *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600">
                  Full Engineering Description *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.fullDescription}
                  onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pcb-amber"
                />
              </div>

              {/* Dynamic Specs Editor */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({ ...form, specs: [...form.specs, { label: '', value: '' }] })
                    }
                    className="text-xs font-bold text-pcb-amber hover:underline"
                  >
                    + Add Spec Row
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {form.specs.map((spec, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Label (e.g. Metering)"
                        value={spec.label}
                        onChange={(e) => {
                          const updated = [...form.specs];
                          updated[idx].label = e.target.value;
                          setForm({ ...form, specs: updated });
                        }}
                        className="w-2/5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-pcb-amber"
                      />
                      <input
                        type="text"
                        placeholder="Value (e.g. Class 0.5 Digital)"
                        value={spec.value}
                        onChange={(e) => {
                          const updated = [...form.specs];
                          updated[idx].value = e.target.value;
                          setForm({ ...form, specs: updated });
                        }}
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 font-mono text-xs outline-none focus:border-pcb-amber"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            specs: form.specs.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg px-2 text-rose-500 hover:bg-rose-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Features Editor */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">
                    Key Features Bullet List
                  </label>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, features: [...form.features, ''] })}
                    className="text-xs font-bold text-pcb-amber hover:underline"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {form.features.map((feat, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Feature bullet point..."
                        value={feat}
                        onChange={(e) => {
                          const updated = [...form.features];
                          updated[idx] = e.target.value;
                          setForm({ ...form, features: updated });
                        }}
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs outline-none focus:border-pcb-amber"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            features: form.features.filter((_, i) => i !== idx),
                          })
                        }
                        className="rounded-lg px-2 text-rose-500 hover:bg-rose-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-navy-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-pcb-amber transition disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
