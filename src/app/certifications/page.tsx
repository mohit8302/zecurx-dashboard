export default function CertificationsPage() {
  return (
    <div className="grid gap-4">
      <div className="panel p-4">
        <div className="text-sm text-[var(--muted)]">Certifications</div>
        <div className="mt-3 grid sm:grid-cols-2 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div className="panel p-3" key={i}>
              <div className="text-sm">Certificate #{1000 + i}</div>
              <div className="text-xs text-[var(--muted)]">Verifiable ID</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


