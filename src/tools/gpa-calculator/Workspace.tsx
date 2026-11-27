import { Plus, Trash2 } from "lucide-react";

import { useState } from "react";

import { calculateSemesterGpa, type CourseGpaEntry } from "@/lib/release1-tools";



export function GpaCalculatorWorkspace() {
  const [courses, setCourses] = useState<CourseGpaEntry[]>([
    { id: "c-1", courseName: "Data Structures", gradePoints: 4.0, credits: 4 },
    { id: "c-2", courseName: "Linear Algebra", gradePoints: 3.7, credits: 3 },
    { id: "c-3", courseName: "Computer Networks", gradePoints: 3.3, credits: 4 },
    { id: "c-4", courseName: "Technical Writing", gradePoints: 4.0, credits: 2 },
  ]);

  const res = calculateSemesterGpa(courses, 4);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Select letter grades or enter numeric grade points (0.0–4.0) and credit hours.
        </p>
        <button
          type="button"
          onClick={() =>
            setCourses((prev) => [
              ...prev,
              {
                id: `c-${Date.now()}`,
                courseName: `Course ${prev.length + 1}`,
                gradePoints: 4.0,
                credits: 3,
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
        >
          <Plus className="h-3.5 w-3.5" /> Add Course
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {courses.map((c) => (
            <div
              key={c.id}
              className="grid gap-3 rounded-2xl border bg-background p-3.5 sm:grid-cols-12 sm:items-end"
            >
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Course Name
                </label>
                <input
                  type="text"
                  value={c.courseName}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((item) =>
                        item.id === c.id ? { ...item, courseName: e.target.value } : item,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 text-xs font-semibold"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Grade (4.0 Scale)
                </label>
                <select
                  value={String(c.gradePoints)}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((item) =>
                        item.id === c.id ? { ...item, gradePoints: Number(e.target.value) } : item,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 text-xs font-semibold"
                >
                  <option value="4">A / A+ (4.0)</option>
                  <option value="3.7">A- (3.7)</option>
                  <option value="3.3">B+ (3.3)</option>
                  <option value="3">B (3.0)</option>
                  <option value="2.7">B- (2.7)</option>
                  <option value="2.3">C+ (2.3)</option>
                  <option value="2">C (2.0)</option>
                  <option value="1.7">C- (1.7)</option>
                  <option value="1">D (1.0)</option>
                  <option value="0">F (0.0)</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-muted-foreground">
                  Credits
                </label>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={c.credits}
                  onChange={(e) =>
                    setCourses((prev) =>
                      prev.map((item) =>
                        item.id === c.id ? { ...item, credits: Number(e.target.value) } : item,
                      ),
                    )
                  }
                  className="mt-1 w-full rounded-xl border bg-card px-3 py-2 font-mono text-xs"
                />
              </div>
              <div className="flex justify-end sm:col-span-1">
                <button
                  type="button"
                  disabled={courses.length <= 1}
                  onClick={() => setCourses((prev) => prev.filter((item) => item.id !== c.id))}
                  className="rounded-xl border p-2 text-muted-foreground hover:text-destructive disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4 lg:col-span-5">
          <h3 className="text-base font-bold">Semester GPA Summary</h3>
          <div className="rounded-2xl bg-primary p-5 text-primary-foreground">
            <p className="text-xs font-bold uppercase tracking-wider opacity-85">Semester GPA</p>
            <p className="mt-1 font-mono text-4xl font-extrabold">{res.gpa.toFixed(2)}</p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-2xl border bg-background p-3.5">
              <p className="text-muted-foreground">Semester Credits</p>
              <p className="mt-1 font-mono text-lg font-bold">{res.totalCredits}</p>
            </div>
            <div className="rounded-2xl border bg-background p-3.5">
              <p className="text-muted-foreground">Quality Points</p>
              <p className="mt-1 font-mono text-lg font-bold">{res.totalPoints}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}