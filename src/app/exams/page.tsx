export default function ExamsPage() {
  return (
    <div className="grid gap-4">
      <div className="panel p-4">
        <div className="text-sm text-[var(--muted)]">Exams</div>
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          <div className="panel p-3">
            <div className="text-sm">Proctored Exam</div>
            <div className="text-xs text-[var(--muted)]">Secure browser mode</div>
          </div>
          <div className="panel p-3">
            <div className="text-sm">Practice Set</div>
            <div className="text-xs text-[var(--muted)]">Adaptive pool</div>
          </div>
        </div>
      </div>
    </div>
  );
}


