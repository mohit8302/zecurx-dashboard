export default function LibraryPage() {
  return (
    <div className="grid gap-4">
      <div className="panel p-4">
        <div className="text-sm text-[var(--muted)]">Learning Library</div>
        <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="panel p-3" key={i}>
              <div className="text-sm">Asset {i + 1}</div>
              <div className="text-xs text-[var(--muted)]">DRM-protected</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


