import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Camera,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Package,
  RefreshCw,
} from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../../components/BrandLogo';
import ProductManagerTab from './ProductManagerTab';
import ImageManagerTab from './ImageManagerTab';
import GalleryManagerTab from './GalleryManagerTab';
import InquiriesTab from './InquiriesTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products & Specs', icon: Package },
  { id: 'images', label: 'Product Images', icon: ImageIcon },
  { id: 'gallery', label: 'Gallery Manager', icon: Camera },
  { id: 'inquiries', label: 'Inquiries Inbox', icon: Inbox },
];

export default function AdminDashboardPage() {
  const { admin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUploadedImages: 0,
    activeCategories: 0,
    unreadInquiries: 0,
  });
  const [products, setProducts] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, prodRes, galRes, inqRes] = await Promise.all([
        api.get('/api/admin/stats'),
        api.get('/api/products'),
        api.get('/api/gallery'),
        api.get('/api/inquiries'),
      ]);
      setStats(statsRes.data.stats);
      setProducts(prodRes.data.products || []);
      setGalleryItems(galRes.data.items || []);
      setInquiries(inqRes.data.inquiries || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to sync dashboard data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const STAT_CARDS = [
    {
      label: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      accent: 'text-pcb-amber bg-amber-50',
    },
    {
      label: 'Total Uploaded Images',
      value: stats.totalUploadedImages,
      icon: ImageIcon,
      accent: 'text-sky-600 bg-sky-50',
    },
    {
      label: 'Active Categories',
      value: stats.activeCategories,
      icon: Layers,
      accent: 'text-indigo-600 bg-indigo-50',
    },
    {
      label: 'Unread Inquiries',
      value: stats.unreadInquiries,
      icon: Inbox,
      accent: 'text-emerald-600 bg-emerald-50',
    },
  ];

  return (
    <div className="min-h-screen bg-canvas">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-navy-900 text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo theme="dark" size="sm" className="shrink-0" />
            <div className="hidden border-l border-slate-700 pl-3 sm:block min-w-0">
              <p className="truncate text-xs font-extrabold text-pcb-gold">Admin Portal</p>
              <p className="truncate font-mono text-[10px] text-slate-400">
                {admin?.email || 'admin@adolfsolutions.com'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchAll}
              title="Refresh data"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-pcb-gold hover:text-pcb-gold transition"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync</span>
            </button>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-navy-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-pcb-gold hover:text-pcb-gold transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-600 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-slate-800 bg-navy-950/70">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    isActive
                      ? 'bg-pcb-amber text-white'
                      : 'text-slate-300 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.id === 'inquiries' && stats.unreadInquiries > 0 && (
                    <span className="rounded-full bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-navy-900">
                      {stats.unreadInquiries}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Summary Cards */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STAT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">{card.label}</span>
                  <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 font-mono text-2xl font-extrabold text-navy-900 sm:text-3xl">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Active Tab Workspace */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-navy-900">Quick Actions</h2>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('images')}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-pcb-amber hover:bg-amber-50/40"
                >
                  <ImageIcon className="h-5 w-5 text-pcb-amber" />
                  <p className="mt-2 text-sm font-extrabold text-navy-900">Upload Product Photos</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Add, reorder, or delete Cloudinary photos on any control card.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-pcb-amber hover:bg-amber-50/40"
                >
                  <Package className="h-5 w-5 text-pcb-amber" />
                  <p className="mt-2 text-sm font-extrabold text-navy-900">Edit Technical Specs</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Manage product descriptions, Class 0.5 specs, and features.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('gallery')}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-pcb-amber hover:bg-amber-50/40"
                >
                  <Camera className="h-5 w-5 text-pcb-amber" />
                  <p className="mt-2 text-sm font-extrabold text-navy-900">Manage PCB Gallery</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Publish showcase photos of test benches and installations.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-pcb-amber hover:bg-amber-50/40"
                >
                  <Inbox className="h-5 w-5 text-pcb-amber" />
                  <p className="mt-2 text-sm font-extrabold text-navy-900">Review Inquiries</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {stats.unreadInquiries} unread quote request(s) waiting.
                  </p>
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-navy-900">Recent Inquiries</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="text-xs font-bold text-pcb-amber hover:underline"
                >
                  View All
                </button>
              </div>
              {inquiries.length === 0 ? (
                <p className="mt-6 text-xs text-slate-500">No inquiries submitted yet.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {inquiries.slice(0, 4).map((inq) => (
                    <div
                      key={inq._id}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-bold text-navy-900">{inq.name}</p>
                        {!inq.isRead && (
                          <span className="rounded bg-pcb-amber px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                            NEW
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                        {inq.productOfInterest}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <ProductManagerTab products={products} onRefresh={fetchAll} />
        )}

        {activeTab === 'images' && (
          <ImageManagerTab products={products} onRefresh={fetchAll} />
        )}

        {activeTab === 'gallery' && (
          <GalleryManagerTab galleryItems={galleryItems} onRefresh={fetchAll} />
        )}

        {activeTab === 'inquiries' && (
          <InquiriesTab inquiries={inquiries} onRefresh={fetchAll} />
        )}
      </main>
    </div>
  );
}
