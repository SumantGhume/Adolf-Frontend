import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Star,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import api from '../../api/axios';
import { compressImageFile } from '../../utils/imageCompress';

export default function ImageManagerTab({ products, onRefresh }) {
  const [selectedId, setSelectedId] = useState(products[0]?._id || '');
  const [queuedFiles, setQueuedFiles] = useState([]);
  const [caption, setCaption] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [busyImageId, setBusyImageId] = useState(null);

  useEffect(() => {
    if (!selectedId && products.length > 0) {
      setSelectedId(products[0]._id);
    } else if (selectedId && !products.some((p) => p._id === selectedId) && products.length > 0) {
      setSelectedId(products[0]._id);
    }
  }, [products, selectedId]);

  const selectedProduct = products.find((p) => p._id === selectedId);

  async function handleFilesSelected(fileList) {
    const rawFiles = Array.from(fileList || []).slice(0, 5);
    if (rawFiles.length === 0) return;

    try {
      const processed = await Promise.all(
        rawFiles.map(async (file) => {
          const compressed = await compressImageFile(file);
          return {
            file: compressed,
            previewUrl: URL.createObjectURL(compressed),
            sizeKB: Math.round(compressed.size / 1024),
          };
        })
      );

      setQueuedFiles((prev) => [...prev, ...processed].slice(0, 5));
    } catch (err) {
      toast.error(err.message || 'Invalid image selected.');
    }
  }

  function removeQueued(idx) {
    setQueuedFiles((prev) => {
      const target = prev[idx];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== idx);
    });
  }

  async function handleUpload() {
    if (!selectedProduct || queuedFiles.length === 0) return;

    // Guard total batch payload size under Vercel's 4.5MB serverless request body limit
    const totalBytes = queuedFiles.reduce((sum, item) => sum + item.file.size, 0);
    if (totalBytes > 4 * 1024 * 1024) {
      toast.error('Combined upload size exceeds 4MB. Upload fewer images per batch.');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      queuedFiles.forEach((item) => formData.append('images', item.file));
      if (caption.trim()) {
        formData.append('caption', caption.trim());
      }

      await api.post(`/api/products/${selectedProduct._id}/images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      queuedFiles.forEach((item) => URL.revokeObjectURL(item.previewUrl));
      setQueuedFiles([]);
      setCaption('');
      toast.success('Images uploaded to Cloudinary and linked to product!');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  }

  async function handleDeleteImage(imageId) {
    if (!selectedProduct) return;
    if (!window.confirm('Delete this image from MongoDB and Cloudinary permanently?')) return;

    setBusyImageId(imageId);
    try {
      await api.delete(`/api/products/${selectedProduct._id}/images/${imageId}`);
      toast.success('Image deleted from MongoDB & Cloudinary.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete image.');
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleSetPrimary(imageId) {
    if (!selectedProduct) return;
    setBusyImageId(imageId);
    try {
      await api.patch(`/api/products/${selectedProduct._id}/images/reorder`, {
        primaryImageId: imageId,
      });
      toast.success('Primary cover image updated.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update cover image.');
    } finally {
      setBusyImageId(null);
    }
  }

  async function handleMoveImage(index, direction) {
    if (!selectedProduct) return;
    const imgs = [...(selectedProduct.images || [])];
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= imgs.length) return;

    const [moved] = imgs.splice(index, 1);
    imgs.splice(targetIdx, 0, moved);

    setBusyImageId(moved._id);
    try {
      await api.patch(`/api/products/${selectedProduct._id}/images/reorder`, {
        orderedIds: imgs.map((img) => img._id),
      });
      toast.success('Image order updated.');
      await onRefresh();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not reorder images.');
    } finally {
      setBusyImageId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-navy-900">
          Dynamic Product Image Manager (Cloudinary)
        </h2>
        <p className="text-xs text-slate-500">
          Upload multiple photos per product, reorder gallery sequence, assign a Primary Cover
          Image, or permanently delete assets from Cloudinary.
        </p>
      </div>

      {/* Product Selector */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
          Select Target Control Card
        </label>
        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-navy-900 outline-none focus:border-pcb-amber"
        >
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.title} ({p.images?.length || 0} images)
            </option>
          ))}
        </select>
      </div>

      {selectedProduct && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Drag-and-Drop Dropzone */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
            <h3 className="text-sm font-extrabold text-navy-900">Upload New Photos</h3>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Auto-compressed client-side under 4MB total for Vercel Serverless compatibility.
            </p>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                handleFilesSelected(e.dataTransfer.files);
              }}
              className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
                dragActive
                  ? 'border-pcb-amber bg-amber-50/70'
                  : 'border-slate-300 bg-slate-50 hover:border-pcb-amber'
              }`}
            >
              <UploadCloud className="h-8 w-8 text-pcb-amber" />
              <p className="mt-2 text-xs font-bold text-navy-900">
                Drag &amp; drop up to 5 images here
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">or click to browse JPG / PNG / WEBP</p>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={(e) => handleFilesSelected(e.target.files)}
                className="hidden"
              />
            </label>

            {/* Instant Preview Queue */}
            {queuedFiles.length > 0 && (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {queuedFiles.map((item, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
                    >
                      <img
                        src={item.previewUrl}
                        alt="Upload preview"
                        className="h-20 w-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 rounded bg-navy-950/80 px-1.5 py-0.5 font-mono text-[9px] text-white">
                        {item.sizeKB}KB
                      </span>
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

                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Optional caption (e.g. Top PCB view)"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-pcb-amber"
                />

                <button
                  type="button"
                  disabled={uploading}
                  onClick={handleUpload}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-pcb-amber px-4 py-2.5 text-xs font-bold text-white transition hover:bg-amber-600 disabled:opacity-60"
                >
                  <ImagePlus className="h-4 w-4" />
                  {uploading
                    ? 'Uploading to Cloudinary...'
                    : `Upload ${queuedFiles.length} Image(s)`}
                </button>
              </div>
            )}
          </div>

          {/* Existing Product Images Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-7">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-navy-900">
                Uploaded Images ({selectedProduct.images?.length || 0})
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                {selectedProduct.slug}
              </span>
            </div>

            {!selectedProduct.images || selectedProduct.images.length === 0 ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center">
                <p className="text-xs font-semibold text-slate-500">
                  No photos uploaded yet. Public page displays the precision PCB schematic until
                  you upload product photography.
                </p>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {selectedProduct.images.map((img, idx) => (
                  <div
                    key={img._id}
                    className={`overflow-hidden rounded-xl border bg-slate-50 ${
                      img.isPrimary ? 'border-pcb-amber ring-2 ring-pcb-amber/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="relative h-40 bg-navy-900">
                      <img
                        src={img.url}
                        alt={img.caption || selectedProduct.title}
                        className="h-full w-full object-cover"
                      />
                      {img.isPrimary && (
                        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md bg-pcb-amber px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow">
                          <Star className="h-3 w-3 fill-white" />
                          PRIMARY COVER
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 p-2.5">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0 || busyImageId === img._id}
                          onClick={() => handleMoveImage(idx, -1)}
                          title="Move earlier"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-navy-900 disabled:opacity-40"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={
                            idx === selectedProduct.images.length - 1 || busyImageId === img._id
                          }
                          onClick={() => handleMoveImage(idx, 1)}
                          title="Move later"
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-navy-900 disabled:opacity-40"
                        >
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        {!img.isPrimary && (
                          <button
                            type="button"
                            disabled={busyImageId === img._id}
                            onClick={() => handleSetPrimary(img._id)}
                            className="rounded-lg border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-semibold text-pcb-amber hover:bg-amber-100"
                          >
                            Set Cover
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={busyImageId === img._id}
                        onClick={() => handleDeleteImage(img._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
