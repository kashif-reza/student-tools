import { Check, Copy, Download, Plus, RotateCcw, Trash2 } from "lucide-react";

import { useState } from "react";

import { downloadText } from "@/lib/file-utils";

import { generateProjectTimeline, type TimelineTaskInput } from "@/lib/release3-tools";



function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      disabled={!text}
      onClick={() => {
        if (!text) return;
        void navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
      }}
      className="inline-flex items-center gap-1.5 rounded-full border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-muted disabled:opacity-40"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden /> Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden /> {label}
        </>
      )}
    </button>
  );
}

// ============================================================================
// 19. PROJECT TIMELINE GENERATOR
// ============================================================================

const SAMPLE_TIMELINE_TASKS: TimelineTaskInput[] = [
  {
    id: "t1",
    title: "Discovery & Architecture Spec",
    owner: "Product Lead",
    startDate: "2026-05-01",
    durationDays: 5,
    status: "completed",
  },
  {
    id: "t2",
    title: "Core Data & Spreadsheet Engine",
    owner: "Data Team",
    startDate: "2026-05-05",
    durationDays: 8,
    status: "completed",
  },
  {
    id: "t3",
    title: "Developer & SQL Workspace UI",
    owner: "Frontend Team",
    startDate: "2026-05-11",
    durationDays: 7,
    status: "in-progress",
  },
  {
    id: "t4",
    title: "Release 3 QA & Production Launch",
    owner: "QA Engineering",
    startDate: "2026-05-18",
    durationDays: 4,
    status: "planned",
    isMilestone: true,
  },
];

function ProjectTimelineGeneratorTool() {
  const [tasks, setTasks] = useState<TimelineTaskInput[]>(SAMPLE_TIMELINE_TASKS);
  const timeline = generateProjectTimeline(tasks);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/40 p-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setTasks((prev) => [
                ...prev,
                {
                  id: `t-${Date.now()}`,
                  title: `Milestone ${prev.length + 1}`,
                  owner: "Team",
                  startDate: "2026-05-20",
                  durationDays: 5,
                  status: "planned",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground"
          >
            <Plus className="h-3.5 w-3.5" /> Add Task
          </button>
          <button
            type="button"
            onClick={() => setTasks(SAMPLE_TIMELINE_TASKS)}
            className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Sample
          </button>
        </div>

        {timeline.ok && (
          <div className="flex items-center gap-2">
            <CopyButton text={timeline.markdownTable} label="Copy Markdown" />
            <button
              type="button"
              onClick={() =>
                downloadText(timeline.csvExport, "project-timeline.csv", "text/csv;charset=utf-8")
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background"
            >
              <Download className="h-3.5 w-3.5" /> Export .CSV
            </button>
          </div>
        )}
      </div>

      <div className="space-y-2.5">
        {tasks.map((task, idx) => (
          <div
            key={task.id}
            className="grid grid-cols-12 items-center gap-2 rounded-2xl border bg-card p-3"
          >
            <input
              type="text"
              aria-label={`Task ${idx + 1} title`}
              value={task.title}
              onChange={(e) =>
                setTasks((prev) =>
                  prev.map((t, i) => (i === idx ? { ...t, title: e.target.value } : t)),
                )
              }
              className="col-span-8 rounded-xl border bg-background px-3 py-1.5 text-xs font-semibold md:col-span-4"
            />
            <input
              type="text"
              aria-label={`Task ${idx + 1} owner`}
              value={task.owner}
              onChange={(e) =>
                setTasks((prev) =>
                  prev.map((t, i) => (i === idx ? { ...t, owner: e.target.value } : t)),
                )
              }
              className="col-span-4 rounded-xl border bg-background px-2.5 py-1.5 text-xs md:col-span-2"
            />
            <input
              type="date"
              aria-label={`Task ${idx + 1} start date`}
              value={task.startDate}
              onChange={(e) =>
                setTasks((prev) =>
                  prev.map((t, i) => (i === idx ? { ...t, startDate: e.target.value } : t)),
                )
              }
              className="col-span-5 rounded-xl border bg-background px-2.5 py-1.5 font-mono text-xs md:col-span-2"
            />
            <input
              type="number"
              min={1}
              aria-label={`Task ${idx + 1} duration days`}
              value={task.durationDays}
              onChange={(e) =>
                setTasks((prev) =>
                  prev.map((t, i) =>
                    i === idx ? { ...t, durationDays: Number(e.target.value) } : t,
                  ),
                )
              }
              className="col-span-2 rounded-xl border bg-background px-2 py-1.5 font-mono text-xs md:col-span-1"
            />
            <select
              aria-label={`Task ${idx + 1} status`}
              value={task.status}
              onChange={(e) =>
                setTasks((prev) =>
                  prev.map((t, i) =>
                    i === idx ? { ...t, status: e.target.value as TimelineTaskInput["status"] } : t,
                  ),
                )
              }
              className="col-span-4 rounded-xl border bg-background px-2 py-1.5 text-xs font-semibold md:col-span-2"
            >
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
              <option value="planned">Planned</option>
              <option value="blocked">Blocked</option>
            </select>
            <button
              type="button"
              aria-label={`Remove task ${idx + 1}`}
              disabled={tasks.length <= 1}
              onClick={() => setTasks((prev) => prev.filter((_, i) => i !== idx))}
              className="col-span-1 grid place-items-center text-muted-foreground hover:text-destructive disabled:opacity-30"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {timeline.ok && (
        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold">Visual Gantt Project Timeline</h3>
              <p className="text-xs text-muted-foreground">
                Span: {timeline.projectStartDate} → {timeline.projectEndDate} (
                {timeline.totalDurationDays} days total • {timeline.completionPercent}% complete)
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {timeline.tasks.map((t) => (
              <div key={t.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold">
                    {t.isMilestone ? "★ " : ""}
                    {t.title} <span className="font-normal text-muted-foreground">({t.owner})</span>
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {t.startDate} → {t.endDate} ({t.durationDays}d)
                  </span>
                </div>
                <svg
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                  aria-label={`${t.title} timeline bar`}
                  className="h-6 w-full overflow-hidden rounded-full bg-muted/60"
                >
                  <rect
                    x={t.leftPercent}
                    y={0}
                    width={t.widthPercent}
                    height={10}
                    rx={3}
                    className={
                      t.status === "completed"
                        ? "fill-primary"
                        : t.status === "in-progress"
                          ? "fill-foreground"
                          : "fill-foreground/35"
                    }
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectTimelineGeneratorWorkspace() {
  return <ProjectTimelineGeneratorTool />;
}
