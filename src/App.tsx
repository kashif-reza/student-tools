import { Hash, Home, Lock, Menu, ShieldCheck, X } from "lucide-react";
import { useState } from "react";
import { HashRouter, Link, Route, Routes, useParams } from "react-router-dom";
import { ExamsprintPlannerWorkspace } from "./tools/examsprint-planner/Workspace";
import { CgpaCalculatorWorkspace } from "./tools/cgpa-calculator/Workspace";
import { GpaCalculatorWorkspace } from "./tools/gpa-calculator/Workspace";
import { GradeCalculatorWorkspace } from "./tools/grade-calculator/Workspace";
import { ExamCountdownWorkspace } from "./tools/exam-countdown/Workspace";
import { PomodoroTimerWorkspace } from "./tools/pomodoro-timer/Workspace";
import { ScientificCalculatorWorkspace } from "./tools/scientific-calculator/Workspace";
import { EquationSolverWorkspace } from "./tools/equation-solver/Workspace";
import { HabitTrackerWorkspace } from "./tools/habit-tracker/Workspace";
import { ProjectTimelineGeneratorWorkspace } from "./tools/project-timeline-generator/Workspace";

interface ToolDef {
  path: string;
  name: string;
  desc: string;
  icon: string;
  component: () => JSX.Element;
}

const TOOLS: ToolDef[] = [
  { path: "examsprint-planner", name: "ExamSprint Study Planner", desc: "Add subjects, exam dates, and difficulty levels to generate a deterministic revision schedule.", icon: "CalendarDays", component: ExamsprintPlannerWorkspace },
  { path: "cgpa-calculator", name: "CGPA Calculator", desc: "Calculate cumulative GPA across multiple semesters with configurable grading scales (4.0, 5.0, or 10.0).", icon: "Award", component: CgpaCalculatorWorkspace },
  { path: "gpa-calculator", name: "GPA Calculator", desc: "Compute semester GPA from course letter grades or grade points and credit hours.", icon: "Calculator", component: GpaCalculatorWorkspace },
  { path: "grade-calculator", name: "Grade Calculator", desc: "Calculate weighted course grades and find the exact final exam score needed to hit your target grade.", icon: "Percent", component: GradeCalculatorWorkspace },
  { path: "exam-countdown", name: "Exam Countdown", desc: "Track live days, hours, and minutes remaining until each upcoming exam or deadline.", icon: "CalendarClock", component: ExamCountdownWorkspace },
  { path: "pomodoro-timer", name: "Pomodoro Timer", desc: "Stay focused with customizable Focus, Short Break, and Long Break intervals and session tracking.", icon: "Timer", component: PomodoroTimerWorkspace },
  { path: "scientific-calculator", name: "Scientific Calculator", desc: "Evaluate trigonometric, logarithmic, factorial, power, and constant expressions in DEG or RAD mode.", icon: "Calculator", component: ScientificCalculatorWorkspace },
  { path: "equation-solver", name: "Equation Solver", desc: "Solve linear equations, quadratic equations (real & complex roots), and 2×2 linear systems with step-by-step work.", icon: "Sigma", component: EquationSolverWorkspace },
  { path: "habit-tracker", name: "Habit Tracker", desc: "Track daily study and personal habits across a 14-day grid with streak counters and completion analytics.", icon: "ListChecks", component: HabitTrackerWorkspace },
  { path: "project-timeline-generator", name: "Project Timeline Generator", desc: "Build visual Gantt project timelines with task durations, milestones, status tracking, and CSV/Markdown export.", icon: "CalendarDays", component: ProjectTimelineGeneratorWorkspace },
];

function findTool(slug: string): ToolDef | undefined {
  return TOOLS.find((t) => t.path === slug);
}

function ToolPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? findTool(slug) : undefined;
  if (!tool) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Tool not found</h1>
        <Link to="/" className="mt-4 inline-block text-sm underline">← Back to all tools</Link>
      </div>
    );
  }
  const Comp = tool.component;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <Home className="h-3 w-3" /> All Student Tools
      </Link>
      <section className="rounded-[1.75rem] border bg-card p-5 shadow-card sm:p-8">
        <div className="border-b pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Student Tools</span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{tool.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{tool.desc}</p>
        </div>
        <div className="mt-6"><Comp /></div>
      </section>
    </div>
  );
}

function HomePage() {
  const [q, setQ] = useState("");
  const filtered = q.trim()
    ? TOOLS.filter((t) =>
        t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.desc.toLowerCase().includes(q.toLowerCase())
      )
    : TOOLS;
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Student Tools</h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">{"10 browser-based student utilities — CGPA, GPA, grade calculator, exam countdown, Pomodoro, scientific calculator and more."}</p>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tools…"
          className="mx-auto mt-4 block w-full max-w-sm rounded-full border bg-card px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-foreground/20"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tool) => (
          <Link
            key={tool.path}
            to={`/tool/${tool.path}`}
            className="flex flex-col gap-2 rounded-2xl border bg-card p-5 transition hover:shadow-md hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground text-xs">
                <Hash className="h-4 w-4" />
              </span>
              <h2 className="text-sm font-bold leading-snug">{tool.name}</h2>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">{tool.desc}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-sm text-muted-foreground">
            No tools match "{q}"
          </div>
        )}
      </div>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b bg-card/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-sm sm:text-base">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-primary-foreground text-xs">
              <Hash className="h-4 w-4" />
            </span>
            Student Tools
          </Link>
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><ShieldCheck className="h-3 w-3" />Browser-Based</span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1"><Lock className="h-3 w-3" />No Uploads</span>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        {TOOLS.length} browser-only utilities — everything runs privately in your browser.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tool/:slug" element={<ToolPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}
