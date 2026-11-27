import { Trash2 } from "lucide-react";

import { useEffect, useState } from "react";



export function ExamCountdownWorkspace() {
  const [exams, setExams] = useState([
    {
      id: "ex-1",
      title: "Algorithms Final Exam",
      date: "2026-11-15T09:00",
      location: "Hall B — Room 204",
    },
    {
      id: "ex-2",
      title: "Database Systems Project Defense",
      date: "2026-11-22T14:00",
      location: "Engineering Lab 3",
    },
  ]);
  const [nowMs, setNowMs] = useState<number | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("2026-12-01T09:00");

  useEffect(() => {
    setNowMs(Date.now());
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-2xl border bg-muted/40 p-4 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-muted-foreground">
            Exam or Deadline Name
          </label>
          <input
            type="text"
            placeholder="e.g. Organic Chemistry Midterm"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-card px-3 py-2 text-xs"
          />
        </div>
        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold text-muted-foreground">
            Exam Date & Time
          </label>
          <input
            type="datetime-local"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
          />
        </div>
        <div className="sm:col-span-3">
          <button
            type="button"
            onClick={() => {
              if (!newTitle.trim()) return;
              setExams((prev) => [
                ...prev,
                {
                  id: `ex-${Date.now()}`,
                  title: newTitle.trim(),
                  date: newDate,
                  location: "Main Campus",
                },
              ]);
              setNewTitle("");
            }}
            className="w-full rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
          >
            + Add Countdown
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {exams.map((ex) => {
          const targetMs = new Date(ex.date).getTime();
          const diff =
            nowMs !== null && Number.isFinite(targetMs) ? Math.max(0, targetMs - nowMs) : 0;
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const mins = Math.floor((diff / (1000 * 60)) % 60);
          const secs = Math.floor((diff / 1000) % 60);

          return (
            <div key={ex.id} className="rounded-3xl border bg-card p-6 shadow-card space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{ex.title}</h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {ex.date.replace("T", " at ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExams((prev) => prev.filter((item) => item.id !== ex.id))}
                  className="rounded-lg border p-1.5 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  ["Days", days],
                  ["Hours", hours],
                  ["Mins", mins],
                  ["Secs", secs],
                ].map(([label, v]) => (
                  <div key={String(label)} className="rounded-2xl bg-muted/60 p-3">
                    <p className="font-mono text-2xl font-extrabold text-foreground">
                      {nowMs === null ? "--" : v}
                    </p>
                    <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}