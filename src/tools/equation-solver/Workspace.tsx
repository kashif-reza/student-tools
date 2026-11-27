import { useState } from "react";

import { solveLinearEquation, solveLinearSystem2x2, solveQuadraticEquation } from "@/lib/release3-tools";



// ============================================================================
// 17. EQUATION SOLVER
// ============================================================================

function EquationSolverTool() {
  const [mode, setMode] = useState<"quadratic" | "linear" | "system2x2">("quadratic");
  // Quadratic ax^2 + bx + c = 0
  const [qa, setQa] = useState(1);
  const [qb, setQb] = useState(-5);
  const [qc, setQc] = useState(6);
  // Linear ax + b = c
  const [la, setLa] = useState(4);
  const [lb, setLb] = useState(-7);
  const [lc, setLc] = useState(13);
  // 2x2 system
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(3);
  const [c1, setC1] = useState(13);
  const [a2, setA2] = useState(5);
  const [b2, setB2] = useState(-1);
  const [c2, setC2] = useState(7);

  const quadRes = solveQuadraticEquation(qa, qb, qc);
  const linRes = solveLinearEquation(la, lb, lc);
  const sysRes = solveLinearSystem2x2(a1, b1, c1, a2, b2, c2);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-muted/40 p-4">
        <button
          type="button"
          onClick={() => setMode("quadratic")}
          className={`rounded-full px-4 py-1.5 text-xs font-bold ${
            mode === "quadratic"
              ? "bg-primary text-primary-foreground"
              : "border bg-card text-foreground"
          }`}
        >
          Quadratic (ax² + bx + c = 0)
        </button>
        <button
          type="button"
          onClick={() => setMode("linear")}
          className={`rounded-full px-4 py-1.5 text-xs font-bold ${
            mode === "linear"
              ? "bg-primary text-primary-foreground"
              : "border bg-card text-foreground"
          }`}
        >
          Linear (ax + b = c)
        </button>
        <button
          type="button"
          onClick={() => setMode("system2x2")}
          className={`rounded-full px-4 py-1.5 text-xs font-bold ${
            mode === "system2x2"
              ? "bg-primary text-primary-foreground"
              : "border bg-card text-foreground"
          }`}
        >
          2×2 Linear System (x, y)
        </button>
      </div>

      {mode === "quadratic" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-3 rounded-2xl border bg-card p-5 lg:col-span-5">
            <div>
              <label htmlFor="quad-a" className="text-xs font-bold">
                a (x² coeff)
              </label>
              <input
                id="quad-a"
                type="number"
                value={qa}
                onChange={(e) => setQa(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label htmlFor="quad-b" className="text-xs font-bold">
                b (x coeff)
              </label>
              <input
                id="quad-b"
                type="number"
                value={qb}
                onChange={(e) => setQb(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label htmlFor="quad-c" className="text-xs font-bold">
                c (constant)
              </label>
              <input
                id="quad-c"
                type="number"
                value={qc}
                onChange={(e) => setQc(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {quadRes.ok ? (
              <div className="rounded-3xl border bg-card p-6 shadow-card space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Roots ({quadRes.nature.replace("-", " ")})
                  </span>
                  <span className="rounded-full bg-primary px-3 py-1 font-mono text-xs font-bold text-primary-foreground">
                    Δ = {quadRes.discriminant}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 font-mono text-xl font-bold">
                  {quadRes.roots.map((r, idx) => (
                    <span key={idx} className="rounded-2xl border bg-muted/40 px-4 py-2">
                      {r}
                    </span>
                  ))}
                </div>
                <div className="space-y-1 border-t pt-3 text-xs text-muted-foreground">
                  <p className="font-bold text-foreground">Step-by-Step Solution:</p>
                  {quadRes.steps.map((s, idx) => (
                    <p key={idx} className="font-mono">
                      {idx + 1}. {s}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <div
                role="alert"
                className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
              >
                {quadRes.error}
              </div>
            )}
          </div>
        </div>
      )}

      {mode === "linear" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-3 gap-3 rounded-2xl border bg-card p-5 lg:col-span-5">
            <div>
              <label htmlFor="lin-a" className="text-xs font-bold">
                a (x coeff)
              </label>
              <input
                id="lin-a"
                type="number"
                value={la}
                onChange={(e) => setLa(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label htmlFor="lin-b" className="text-xs font-bold">
                b (constant)
              </label>
              <input
                id="lin-b"
                type="number"
                value={lb}
                onChange={(e) => setLb(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
            <div>
              <label htmlFor="lin-c" className="text-xs font-bold">
                c (RHS)
              </label>
              <input
                id="lin-c"
                type="number"
                value={lc}
                onChange={(e) => setLc(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border bg-background px-3 py-2 font-mono text-sm"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            {linRes.ok ? (
              <div className="rounded-3xl border bg-card p-6 shadow-card space-y-3">
                <p className="font-mono text-2xl font-bold">x = {linRes.x}</p>
                {linRes.steps.map((s, idx) => (
                  <p key={idx} className="font-mono text-xs text-muted-foreground">
                    {idx + 1}. {s}
                  </p>
                ))}
              </div>
            ) : (
              <div
                role="alert"
                className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
              >
                {linRes.error}
              </div>
            )}
          </div>
        </div>
      )}

      {mode === "system2x2" && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-3 rounded-2xl border bg-card p-5 lg:col-span-5">
            <p className="text-xs font-bold">Equation 1: a₁x + b₁y = c₁</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                aria-label="a1"
                value={a1}
                onChange={(e) => setA1(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
              <input
                type="number"
                aria-label="b1"
                value={b1}
                onChange={(e) => setB1(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
              <input
                type="number"
                aria-label="c1"
                value={c1}
                onChange={(e) => setC1(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
            <p className="text-xs font-bold pt-2">Equation 2: a₂x + b₂y = c₂</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                aria-label="a2"
                value={a2}
                onChange={(e) => setA2(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
              <input
                type="number"
                aria-label="b2"
                value={b2}
                onChange={(e) => setB2(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
              <input
                type="number"
                aria-label="c2"
                value={c2}
                onChange={(e) => setC2(Number(e.target.value))}
                className="rounded-xl border bg-background px-3 py-2 font-mono text-xs"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            {sysRes.ok ? (
              <div className="rounded-3xl border bg-card p-6 shadow-card space-y-3">
                <p className="font-mono text-2xl font-bold">
                  x = {sysRes.x}, y = {sysRes.y}
                </p>
                {sysRes.steps.map((s, idx) => (
                  <p key={idx} className="font-mono text-xs text-muted-foreground">
                    {idx + 1}. {s}
                  </p>
                ))}
              </div>
            ) : (
              <div
                role="alert"
                className="rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
              >
                {sysRes.error}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function EquationSolverWorkspace() {
  return <EquationSolverTool />;
}
