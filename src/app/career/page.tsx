export default function CareerPage() {
  return (
    <div className="grid gap-4">
      <div className="panel p-4">
        <div className="text-sm text-[var(--muted)]">Career & Internship</div>
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="panel p-3">
            <div className="text-sm">Resume Builder</div>
            <div className="text-xs text-[var(--muted)]">Template-driven</div>
          </div>
          <div className="panel p-3">
            <div className="text-sm">Portfolio Maker</div>
            <div className="text-xs text-[var(--muted)]">Hosted pages</div>
          </div>
        </div>
      </div>
    </div>
  );
}


