import { useState } from "react";

import { evaluateScientificExpression, type AngleUnit } from "@/lib/release3-tools";



// ============================================================================
// 16. SCIENTIFIC CALCULATOR
// ============================================================================

function ScientificCalculatorTool() {
  const [expr, setExpr] = useState("sin(30) + sqrt(144) + 5!");
  const [angleUnit, setAngleUnit] = useState<AngleUnit>("deg");
  const [lastAns, setLastAns] = useState(0);
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  const evaluated = evaluateScientificExpression(expr, { angleUnit, lastAnswer: lastAns });

  const appendToken = (t: string) => setExpr((prev) => `${prev}${t}`);

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="rounded-3xl border bg-ink p-6 text-ink-foreground shadow-card">
          <div className="flex items-center justify-between">
            <div className="inline-flex rounded-full bg-background/15 p-1">
              <button
                type="button"
                onClick={() => setAngleUnit("deg")}
                className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase ${
                  angleUnit === "deg" ? "bg-primary text-primary-foreground" : "text-ink-foreground"
                }`}
              >
                DEG
              </button>
              <button
                type="button"
                onClick={() => setAngleUnit("rad")}
                className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase ${
                  angleUnit === "rad" ? "bg-primary text-primary-foreground" : "text-ink-foreground"
                }`}
              >
                RAD
              </button>
            </div>
            <span className="font-mono text-xs text-ink-foreground/70">Ans = {lastAns}</span>
          </div>

          <input
            type="text"
            aria-label="Scientific expression input"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            placeholder="e.g. sin(45) * sqrt(2) + log(100)"
            className="mt-4 w-full rounded-2xl bg-background/10 px-4 py-3 font-mono text-lg text-ink-foreground outline-none"
          />

          <div className="mt-4 flex items-baseline justify-between border-t border-ink-foreground/15 pt-4">
            <span className="text-xs uppercase tracking-wider text-ink-foreground/60">Result</span>
            <span className="font-mono text-3xl font-bold text-primary">
              {evaluated.ok ? evaluated.formatted : evaluated.error}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {[
            "sin(",
            "cos(",
            "tan(",
            "sqrt(",
            "cbrt(",
            "ln(",
            "log(",
            "exp(",
            "pi",
            "e",
            "(",
            ")",
            "^",
            "!",
            "%",
            "7",
            "8",
            "9",
            "/",
            "abs(",
            "4",
            "5",
            "6",
            "*",
            "ans",
            "1",
            "2",
            "3",
            "-",
            "C",
            "0",
            ".",
            "+",
          ].map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => {
                if (btn === "C") setExpr("");
                else appendToken(btn);
              }}
              className="rounded-2xl border bg-card py-3 font-mono text-xs font-bold transition hover:bg-muted"
            >
              {btn}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              if (evaluated.ok) {
                setLastAns(evaluated.value);
                setHistory((prev) => [{ expr, res: evaluated.formatted }, ...prev.slice(0, 9)]);
              }
            }}
            className="col-span-2 rounded-2xl bg-primary py-3 font-mono text-xs font-bold text-primary-foreground"
          >
            = Evaluate & Save
          </button>
        </div>
      </div>

      <div className="space-y-3 lg:col-span-5">
        <div className="rounded-2xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold">Calculation Tape History</h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setHistory([])}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>
          {history.length === 0 ? (
            <p className="mt-3 text-xs text-muted-foreground">
              Click &ldquo;= Evaluate &amp; Save&rdquo; to log expressions to your calculation tape.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 font-mono text-xs">
              {history.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-xl border bg-muted/30 px-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() => setExpr(item.expr)}
                    className="text-left hover:underline"
                  >
                    {item.expr}
                  </button>
                  <span className="font-bold">= {item.res}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function ScientificCalculatorWorkspace() {
  return <ScientificCalculatorTool />;
}
