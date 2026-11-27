import { Pause, Play, RotateCcw } from "lucide-react";

import { useEffect, useState } from "react";



export function PomodoroTimerWorkspace() {
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);
  const [taskName, setTaskName] = useState("Complete Chapter 4 Practice Problems");

  const durations = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === "focus") {
            setCompletedPomodoros((c) => c + 1);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode]);

  const switchMode = (next: "focus" | "short" | "long") => {
    setRunning(false);
    setMode(next);
    setSecondsLeft(durations[next]);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <div className="inline-flex rounded-full border bg-muted/40 p-1.5">
        {(
          [
            ["focus", "Focus Sprint (25m)"],
            ["short", "Short Break (5m)"],
            ["long", "Long Break (15m)"],
          ] as const
        ).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => switchMode(m)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
              mode === m ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="rounded-[2.5rem] border bg-card p-10 shadow-card space-y-6">
        <input
          type="text"
          aria-label="Current study task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          className="mx-auto block w-full max-w-md rounded-xl border bg-background px-4 py-2 text-center text-sm font-semibold"
        />

        <p className="font-mono text-7xl font-extrabold tracking-tight text-foreground md:text-8xl">
          {mm}:{ss}
        </p>

        <div className="flex justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground shadow-sm"
          >
            {running ? (
              <>
                <Pause className="h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Start Timer
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(durations[mode]);
            }}
            className="inline-flex items-center gap-2 rounded-full border bg-background px-6 py-3 text-sm font-semibold text-foreground"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>

        <p className="text-xs font-semibold text-muted-foreground">
          Completed Focus Sessions Today: <strong>{completedPomodoros}</strong>
        </p>
      </div>
    </div>
  );
}