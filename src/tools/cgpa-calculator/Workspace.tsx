import { Plus, Trash2 } from "lucide-react";

import { useState } from "react";

import { calculateCgpa, type SemesterEntry } from "@/lib/release1-tools";



// ============================================================================
// Group 1B: Student & Academic Calculators & Timers
// ============================================================================

export function CgpaCalculatorWorkspace() {
  const [scaleMax, setScaleMax] = useState<4 | 5 | 10>(4);
  const [semesters, setSemesters] = useState<SemesterEntry[]>([
    { id: "sem-1", name: "Semester 1", gpa: 3.65, credits: 16 },
    { id: "sem-2", name: "Semester 2", gpa: 3.8, credits: 18 },
    { id: "sem-3", name: "Semester 3", gpa: 3.9, credits: 15 },
  ]);

  const res = calculateCgpa(semesters, scaleMax);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span>Grading Scale Maximum:</span>
          {([4, 5, 10] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScaleMax(sc)}
              className={`rounded-full px-3.5 py-1 ${
                scaleMax === sc ? "bg-primary text-primary-foreground" : "border bg-card"
              }`}
            >
              {sc}.0 Scale
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setSemesters((prev) => [
              ...prev,
              {
                id: `sem-${Date.now()}`,
                name: `Semester ${prev.length + 1}`,
                gpa: Math.min(scaleMax, 3.5),
                credits: 15,
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-1.5 text-xs font-semibold text-background"
        >
          <Plus className="h-3.5 w-3.5" /> Add Semester
        </button>
      </div>

      {!res.ok && (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 p-3.5 text-xs text-destructive"
        >
          {res.error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {semesters.map((sem, idx) => (
            <div
              key={sem.id}
              className="grid gap-3 rounded-2xl border bg-background p-3.5 sm:grid-cols-12 sm:items-end"
            >
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Term Name
                </label>
                <input
                  type="text"
                  value={sem.name}
                  onChange={(e) =>
                    setSemesters((prev) =>
                      prev.map((s) => (s.id === sem.id ? { ...s, name: e.target.value } : s)),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Semester GPA (max {scaleMax}.0)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  max={scaleMax}
                  value={sem.gpa}
                  onChange={(e) =>
                    setSemesters((prev) =>
                      prev.map((s) =>
                        s.id === sem.id ? { ...s, gpa: Number(e.target.value) } : s,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Credits / Units
                </label>
                <input
                  type="number"
                  step="0.5"
                  min={0.5}
                  value={sem.credits}
                  onChange={(e) =>
                    setSemesters((prev) =>
                      prev.map((s) =>
                        s.id === sem.id ? { ...s, credits: Number(e.target.value) } : s,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
                />
              </div>
              <div className="flex justify-end sm:col-span-1">
                <button
                  type="button"
                  disabled={semesters.length <= 1}
                  aria-label={`Remove ${sem.name || idx + 1}`}
                  onClick={() => setSemesters((prev) => prev.filter((s) => s.id !== sem.id))}
                  className="rounded-xl border p-2 text-muted-foreground hover:text-destructive disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4 lg:col-span-5">
          <h3 className="text-base font-bold">Cumulative GPA Result</h3>
          <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-wider opacity-85">
              Cumulative GPA (on {scaleMax}.0 scale)
            </p>
            <p className="mt-1 font-mono text-4xl font-extrabold">{res.cgpa.toFixed(2)}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl border bg-background p-3.5">
              <p className="text-muted-foreground">Total Credits</p>
              <p className="mt-1 font-mono text-lg font-bold">{res.totalCredits}</p>
            </div>
            <div className="rounded-2xl border bg-background p-3.5">
              <p className="text-muted-foreground">Scale Ratio</p>
              <p className="mt-1 font-mono text-lg font-bold">{res.percentageEquivalent}%</p>
            </div>
          </div>
          <p className="text-[11px] text-muted-foreground">
            Calculated as total quality points ({res.totalQualityPoints}) divided by total credit
            hours ({res.totalCredits}). Verify your university&apos;s official conversion table for
            transcript equivalence.
          </p>
        </div>
      </div>
    </div>
  );
}