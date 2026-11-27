import { Plus, Trash2 } from "lucide-react";

import { useState } from "react";

import { calculateHabitMetrics, type HabitItem } from "@/lib/release3-tools";



// ============================================================================
// 18. HABIT TRACKER
// ============================================================================

const DEFAULT_HABITS: HabitItem[] = [
  {
    id: "h1",
    name: "Deep Work / Problem Solving (60m)",
    category: "Study",
    completedDays: [true, true, false, true, true, true, true],
  },
  {
    id: "h2",
    name: "Spaced Repetition Flashcards",
    category: "Memory",
    completedDays: [true, true, true, true, false, true, true],
  },
  {
    id: "h3",
    name: "30m Walk & Hydration",
    category: "Wellness",
    completedDays: [false, true, true, true, true, false, true],
  },
];

const DAY_LABELS = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Today"];

function HabitTrackerTool() {
  const [habits, setHabits] = useState<HabitItem[]>(DEFAULT_HABITS);
  const [newHabitName, setNewHabitName] = useState("");
  const [newHabitCat, setNewHabitCat] = useState("Study");

  const metrics = calculateHabitMetrics(habits);

  const toggleDay = (habitId: string, dayIdx: number) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === habitId
          ? {
              ...h,
              completedDays: h.completedDays.map((done, i) => (i === dayIdx ? !done : done)),
            }
          : h,
      ),
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Overall Completion Rate</p>
          <p className="mt-1 text-2xl font-bold">{metrics.overallCompletionPercent}%</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Best Active Streak</p>
          <p className="mt-1 text-2xl font-bold">{metrics.topStreak} days</p>
        </div>
        <div className="rounded-2xl border bg-card p-4">
          <p className="text-xs text-muted-foreground">Tracked Habits</p>
          <p className="mt-1 text-2xl font-bold">{habits.length}</p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!newHabitName.trim()) return;
          setHabits((prev) => [
            ...prev,
            {
              id: `h-${Date.now()}`,
              name: newHabitName.trim(),
              category: newHabitCat,
              completedDays: [false, false, false, false, false, false, false],
            },
          ]);
          setNewHabitName("");
        }}
        className="flex flex-wrap items-center gap-3 rounded-2xl border bg-muted/40 p-4"
      >
        <input
          type="text"
          aria-label="New habit name"
          placeholder="Add a daily habit (e.g. Read 20 pages)..."
          value={newHabitName}
          onChange={(e) => setNewHabitName(e.target.value)}
          className="min-w-60 flex-1 rounded-xl border bg-card px-3.5 py-2 text-xs outline-none"
        />
        <select
          aria-label="Habit category"
          value={newHabitCat}
          onChange={(e) => setNewHabitCat(e.target.value)}
          className="rounded-xl border bg-card px-3 py-2 text-xs font-semibold"
        >
          <option value="Study">Study</option>
          <option value="Code">Code</option>
          <option value="Wellness">Wellness</option>
          <option value="Reading">Reading</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> Add Habit
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full border-collapse text-left text-xs">
          <thead className="border-b bg-muted/40">
            <tr>
              <th className="px-4 py-3 font-bold">Habit</th>
              {DAY_LABELS.map((d) => (
                <th key={d} className="px-2.5 py-3 text-center font-semibold">
                  {d}
                </th>
              ))}
              <th className="px-3 py-3 text-center font-bold">Streak</th>
              <th className="px-3 py-3 text-center font-bold">Rate</th>
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y">
            {habits.map((h) => {
              const stat = metrics.habitStats.find((s) => s.id === h.id);
              return (
                <tr key={h.id}>
                  <td className="px-4 py-3">
                    <p className="font-bold text-foreground">{h.name}</p>
                    <span className="text-[11px] text-muted-foreground">{h.category}</span>
                  </td>
                  {h.completedDays.map((done, dIdx) => (
                    <td key={dIdx} className="px-2.5 py-3 text-center">
                      <button
                        type="button"
                        aria-label={`Toggle ${h.name} ${DAY_LABELS[dIdx]}`}
                        onClick={() => toggleDay(h.id, dIdx)}
                        className={`mx-auto grid h-7 w-7 place-items-center rounded-lg border font-bold transition ${
                          done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "bg-background text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {done ? "✓" : ""}
                      </button>
                    </td>
                  ))}
                  <td className="px-3 py-3 text-center font-mono font-bold">
                    {stat?.currentStreak ?? 0}d
                  </td>
                  <td className="px-3 py-3 text-center font-mono">
                    {stat?.completionRatePercent ?? 0}%
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      aria-label={`Delete ${h.name}`}
                      onClick={() => setHabits((prev) => prev.filter((item) => item.id !== h.id))}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function HabitTrackerWorkspace() {
  return <HabitTrackerTool />;
}
