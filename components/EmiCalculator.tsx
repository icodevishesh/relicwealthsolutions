"use client";

import { useMemo, useState } from "react";
import { card, focus, h3, label } from "@/lib/ui";

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Number.isFinite(v) ? v : min));

type FieldProps = {
  id: string;
  title: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  display: string;
};

function Field({ id, title, value, min, max, step, unit, onChange, display }: FieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label htmlFor={`${id}-num`} className="text-base font-medium text-white">{title}</label>
        <span className="text-base font-semibold text-[var(--color-accent)]" aria-hidden="true">{display}</span>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <input
          id={`${id}-range`}
          type="range"
          aria-label={`${title} slider`}
          min={min}
          max={max}
          step={step}
          value={clamp(value, min, max)}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`h-8 w-full cursor-pointer touch-pan-y accent-[var(--color-primary)] ${focus}`}
        />
        <div className="relative w-full shrink-0 sm:w-36">
          <input
            id={`${id}-num`}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(e.target.valueAsNumber)}
            onBlur={() => onChange(clamp(value, min, max))}
            className={`min-h-12 w-full rounded-[var(--radius-default)] border border-white/15 bg-[var(--color-surface-alt)] pl-3 pr-12 text-base text-white ${focus}`}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[var(--color-secondary)]">{unit}</span>
        </div>
      </div>
      <p className="mt-1 text-sm text-[var(--color-secondary)]">
        Between {min.toLocaleString("en-IN")} and {max.toLocaleString("en-IN")} {unit}
      </p>
    </div>
  );
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState(1_000_000);
  const [rate, setRate] = useState(9);
  const [years, setYears] = useState(5);

  const result = useMemo(() => {
    const P = clamp(amount, 10_000, 100_000_000);
    const annual = clamp(rate, 0, 40);
    const n = Math.round(clamp(years, 1, 30)) * 12;
    const r = annual / 12 / 100;
    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - P;

    const rows: { year: number; principal: number; interest: number; balance: number }[] = [];
    let balance = P;
    for (let y = 1; y <= n / 12; y++) {
      let pp = 0;
      let ii = 0;
      for (let m = 0; m < 12; m++) {
        const i = balance * r;
        const p = emi - i;
        ii += i;
        pp += p;
        balance -= p;
      }
      rows.push({ year: y, principal: pp, interest: ii, balance: Math.max(0, balance) });
    }
    return { P, emi, total, interest, rows, principalPct: (P / total) * 100 };
  }, [amount, rate, years]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form className={`${card} space-y-8`} onSubmit={(e) => e.preventDefault()} aria-label="EMI inputs">
        <h2 className={h3}>Loan details</h2>
        <Field id="amount" title="Loan amount" value={amount} min={10_000} max={100_000_000} step={10_000} unit="₹" onChange={setAmount} display={inr.format(result.P)} />
        <Field id="rate" title="Interest rate (per year)" value={rate} min={0} max={40} step={0.1} unit="%" onChange={setRate} display={`${clamp(rate, 0, 40)}%`} />
        <Field id="years" title="Tenure" value={years} min={1} max={30} step={1} unit="yrs" onChange={setYears} display={`${Math.round(clamp(years, 1, 30))} years`} />
        <p className="text-sm leading-[22px] text-[var(--color-secondary)]">
          Illustrative estimate using the standard reducing-balance formula. Actual EMI depends on the
          lender&apos;s terms, processing fees and rounding.
        </p>
      </form>

      <div className="space-y-6">
        <section className={card} aria-labelledby="emi-result">
          <h2 id="emi-result" className={h3}>Your estimate</h2>
          <div aria-live="polite" className="mt-4">
            <p className="text-sm font-medium uppercase tracking-widest text-[var(--color-secondary)]">Monthly EMI</p>
            <p className="mt-1 text-4xl font-semibold text-[var(--color-primary)] md:text-5xl">{inr.format(result.emi)}</p>
          </div>

          <div className="mt-6 flex flex-col items-center gap-5 sm:mt-8 sm:flex-row sm:gap-6">
            <div
              role="img"
              aria-label={`Principal is ${result.principalPct.toFixed(0)} percent of total payment; interest is ${(100 - result.principalPct).toFixed(0)} percent`}
              className="size-32 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(var(--color-primary) 0 ${result.principalPct}%, var(--color-accent) ${result.principalPct}% 100%)`,
                mask: "radial-gradient(circle at center, transparent 50%, #000 51%)",
                WebkitMask: "radial-gradient(circle at center, transparent 50%, #000 51%)",
              }}
            />
            <dl className="w-full space-y-3 text-base">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-[var(--color-secondary)]"><span className="size-3 rounded-sm bg-[var(--color-primary)]" aria-hidden="true" />Principal</dt>
                <dd className="font-semibold text-white">{inr.format(result.P)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-[var(--color-secondary)]"><span className="size-3 rounded-sm bg-[var(--color-accent)]" aria-hidden="true" />Total interest</dt>
                <dd className="font-semibold text-white">{inr.format(result.interest)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                <dt className="text-[var(--color-secondary)]">Total payment</dt>
                <dd className="font-semibold text-white">{inr.format(result.total)}</dd>
              </div>
            </dl>
          </div>
        </section>

        <details className={`${card} !p-0`}>
          <summary className={`cursor-pointer rounded-[calc(var(--radius-default)*3)] px-6 py-4 text-base font-semibold text-white ${focus}`}>
            Year-by-year breakdown
          </summary>
          <div className="overflow-x-auto px-6 pb-6">
            <table className="w-full min-w-[420px] text-left text-sm">
              <caption className="sr-only">Yearly principal, interest and closing balance</caption>
              <thead>
                <tr className="border-b border-white/10 text-[var(--color-secondary)]">
                  <th scope="col" className="py-2 pr-3 font-medium">Year</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Principal</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Interest</th>
                  <th scope="col" className="py-2 text-right font-medium">Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((row) => (
                  <tr key={row.year} className="border-b border-white/10 last:border-0">
                    <th scope="row" className="py-2 pr-3 font-medium">{row.year}</th>
                    <td className="py-2 pr-3 text-right">{inr.format(row.principal)}</td>
                    <td className="py-2 pr-3 text-right">{inr.format(row.interest)}</td>
                    <td className="py-2 text-right">{inr.format(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </div>
  );
}
