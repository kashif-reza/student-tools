import { Plus, Trash2 } from "lucide-react";

import { useState } from "react";

import { calculateWeightedGrade, type GradeAssessmentItem } from "@/lib/release1-tools";



export function GradeCalculatorWorkspace() {
  const [items, setItems] = useState<GradeAssessmentItem[]>([
    { id: "g-1", name: "Homework & Labs", scorePercent: 94, weightPercent: 25 },
    { id: "g-2", name: "Midterm Exam", scorePercent: 86, weightPercent: 35 },
  ]);
  const [targetOverall, setTargetOverall] = useState(90);

  const res = calculateWeightedGrade(items, targetOverall);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs font-semibold">
          Target Overall Course Grade (%):
          <input
            type="number"
            min={0}
            max={100}
            value={targetOverall}
            onChange={(e) => setTargetOverall(Number(e.target.value))}
            className="w-20 rounded-xl border bg-card px-3 py-1.5 font-mono text-sm font-bold"
          />
        </label>
        <button
          type="button"
          onClick={() =>
            setItems((prev) => [
              ...prev,
              {
                id: `g-${Date.now()}`,
                name: `Assessment ${prev.length + 1}`,
                scorePercent: 85,
                weightPercent: 15,
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> Add Graded Item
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
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 rounded-2xl border bg-background p-3.5 sm:grid-cols-12 sm:items-end"
            >
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Assignment / Exam
                </label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((x) => (x.id === item.id ? { ...x, name: e.target.value } : x)),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Score (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={150}
                  value={item.scorePercent}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((x) =>
                        x.id === item.id ? { ...x, scorePercent: Number(e.target.value) } : x,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Weight (%)
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={item.weightPercent}
                  onChange={(e) =>
                    setItems((prev) =>
                      prev.map((x) =>
                        x.id === item.id ? { ...x, weightPercent: Number(e.target.value) } : x,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
                />
              </div>
              <div className="flex justify-end sm:col-span-1">
                <button
                  type="button"
                  disabled={items.length <= 1}
                  onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                  className="rounded-xl border p-2 text-muted-foreground hover:text-destructive disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4 lg:col-span-5">
          <h3 className="text-base font-bold">Weighted Grade & Final Target</h3>
          <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-wider opacity-85">
              Current Average ({res.completedWeightPercent}% of course graded)
            </p>
            <p className="mt-1 font-mono text-3xl font-extrabold">
              {res.currentWeightedAverage}% ({res.letterEstimate})
            </p>
          </div>
          {res.requiredOnRemainingPercent !== null && (
            <div className="rounded-2xl border bg-background p-4">
              <p className="text-xs font-semibold text-muted-foreground">
                Score Needed on Remaining {res.remainingWeightPercent}% (Final Exam) for{" "}
                {targetOverall}%:
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {res.requiredOnRemainingPercent}%
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}