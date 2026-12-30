export default function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="h-52 w-full rounded-xl bg-slate-200" />
      <div className="mt-5 h-4 w-28 rounded bg-slate-200" />
      <div className="mt-3 h-6 w-3/4 rounded bg-slate-200" />
      <div className="mt-2 h-4 w-full rounded bg-slate-100" />
      <div className="mt-1 h-4 w-5/6 rounded bg-slate-100" />
      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="h-10 rounded-lg bg-slate-100" />
        <div className="h-10 rounded-lg bg-slate-100" />
      </div>
    </div>
  );
}
