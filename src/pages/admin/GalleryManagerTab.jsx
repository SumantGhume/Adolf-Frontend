import { useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowLeft, ArrowRight, ImagePlus, Trash2, UploadCloud, X } from 'lucide-react';
import api from '../../api/axios';
import { compressImageFile } from '../../utils/imageCompress';

const GALLERY_CATEGORIES = [
  'PCB Hardware',
  'Servo Stabilizer Builds',
  'Testing & Calibration',
  'Vending Controllers',
  'Field Installations',
];

export default function GalleryManagerTab({ galleryItems, onRefresh }) {
  const [queuedFiles, setQueuedFiles] = useState([]);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState(GALLERY_CATEGORIES[0]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState(null);

  async function handleFiles(fileList) {
    const raw = Array.from(fileList || []).slice(0, 5);
    if (raw.length === 0) return;

    try {
      const processed = await Promise.all(
        raw.map(async (f) => {
          const compressed = await compressImageFile(f);
          return {
            file: compressed,
            previewUrl: URL.createObjectURL(compressed),
            sizeKB: Math.round(compressed.size / 1024),
          };
        })
      );
      setQueuedFiles((prev) => [...prev, ...processed].slice(0, 5));
    } catch (err) {
      toast.error(err.message || 'Invalid image file.');
    }
  }

  function removeQueued(idx) {
    setQueuedFiles((prev) => {
      const target = prev[idx];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== idx);
    });
  }

  async function handleUpload(e) {
    e.preventDefault();
    if (queuedFiles.length === 0) {
      toast.error('Please select at least one photo.');
      return;
    }

    const totalBytes = queuedFiles.reduce((sum, item) => sum + item.file.size, 0);
    if (totalBytes > 4 * 1024 * 1024) {
      toast.error('Combined batch exceeds 4MB. Upload fewer images at once.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      queuedFiles.forEach((item) => formData.append('images', item.file));
      formData.append('title', title.trim() || 'ADOLF Engineering Showcase');
      formData.append('caption', caption.trim());
      formData.append('category', category);

      await api.post('/api/gallery', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      queuedFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setQueuedFiles([]);
      setTitle('');
      setCaption('');
      toast.success('Gallery photos uploaded to Cloudinary!');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gallery upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this gallery item from MongoDB and Cloudinary?')) return;
    setBusyId(id);
    try {
      await api.delete(`/api/gallery/${id}`);
      toast.success('Gallery item deleted.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete gallery item.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleMove(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= galleryItems.length) return;
    const copy = [...galleryItems];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);

    setBusyId(moved._id);
    try {
      await api.patch('/api/gallery/reorder', {
        orderedIds: copy.map((item) => item._id),
      });
      toast.success('Gallery order updated.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reorder gallery.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">Standalone Gallery Manager</h2>
        <p className="text-xs text-slate-500">
          Upload PCB close-ups, factory testing benches, and installation photos for the public
          Gallery page.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleUpload}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4"
        >
          <h3 className="text-sm font-extrabold text-navy-900">Upload Gallery Photo</h3>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3-Phase SCVS Test Bench"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-pcb-amber"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-pcb-amber"
            >
              {GALLERY_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600">
              Caption (Optional)
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Short hardware description..."
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-pcb-amber"
            />
          </div>

          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              handleFiles(e.dataTransfer.files);
            }}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
              dragActive
                ? 'border-pcb-amber bg-amber-50'
                : 'border-slate-300 bg-slate-50 hover:border-pcb-amber'
            }`}
          >
            <UploadCloud className="h-7 w-7 text-pcb-amber" />
            <p className="mt-1.5 text-xs font-bold text-navy-900">Drop images or click</p>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              onChange={(e) => handleFiles(e.target.files)}
              className="hidden"
            />
          </label>

          {queuedFiles.length > 0 && (
            <div className="grid grid-cols-3 gap-2">
              {queuedFiles.map((q, idx) => (
                <div key={idx} className="relative overflow-hidden rounded-lg border border-slate-200">
                  <img src={q.previewUrl} alt="Preview" className="h-16 w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeQueued(idx)}
                    className="absolute right-1 top-1 rounded-full bg-navy-950/80 p-0.5 text-white hover:bg-rose-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            type="submit"
            disabled={uploading || queuedFiles.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-pcb-amber px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-600 transition disabled:opacity-50"
          >
            <ImagePlus className="h-4 w-4" />
            {uploading ? 'Uploading...' : 'Publish to Gallery'}
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-8">
          <h3 className="text-sm font-extrabold text-navy-900">
            Published Gallery Items ({galleryItems.length})
          </h3>

          {galleryItems.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-xs text-slate-500">
              No gallery items uploaded yet.
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {galleryItems.map((item, idx) => (
                <div
                  key={item._id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="h-40 w-full bg-navy-900 object-cover"
                  />
                  <div className="p-3">
                    <span className="font-mono text-[10px] font-semibold uppercase text-pcb-amber">
                      {item.category}
                    </span>
                    <p className="truncate text-xs font-bold text-navy-900">{item.title}</p>
                    {item.caption && (
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">{item.caption}</p>
                    )}

                    <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0 || busyId === item._id}
                          onClick={() => handleMove(idx, -1)}
                          className="rounded border border-slate-200 bg-white p-1 text-slate-600 disabled:opacity-40"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === galleryItems.length - 1 || busyId === item._id}
                          onClick={() => handleMove(idx, 1)}
                          className="rounded border border-slate-200 bg-white p-1 text-slate-600 disabled:opacity-40"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        disabled={busyId === item._id}
                        onClick={() => handleDelete(item._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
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
      </div>
    </div>
  );
}
