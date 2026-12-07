export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";

export const serif = "font-[family-name:var(--font-serif)]";
export const bodyFont = "font-[family-name:var(--font-body)]";
export const display = "font-[family-name:var(--font-heading)]";

export const container = "mx-auto w-full max-w-[var(--container-width)] px-5 md:px-8";
export const sectionPad = "py-16 md:py-[var(--section-spacing)]";

/** Accent + neutral text helpers for the dark theme. */
export const accent = "#7669FE";
export const goldAccent = "#FFC402";
export const textMuted = "text-[var(--color-secondary)]";
export const linkClass =
  "text-[var(--color-link)] underline-offset-4 transition-colors duration-[300ms] ease-in-out hover:text-white hover:underline";
export const eyebrow =
  "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]";

export const h1 = `${display} text-[38px] leading-[1.1] font-bold tracking-tight text-white md:text-[length:var(--font-size-h1)]`;

export const h2 = `${display} text-[32px] leading-[1.15] font-bold tracking-tight text-white md:text-[length:var(--font-size-h2)]`;

export const h3 = `${display} text-xl leading-tight font-semibold text-white md:text-2xl`;

export const card =
  "rounded-[calc(var(--radius-default)*3)] border border-white/[0.08] bg-[var(--color-surface)] p-6 md:p-8";

export const cardHover =
  "transition-all duration-[300ms] ease-in-out hover:-translate-y-1 hover:border-[var(--color-primary)]/60 hover:shadow-[0_20px_45px_-22px_rgba(118,105,254,0.55)]";

export const btnPrimary = `btn-gradient inline-flex min-h-12 items-center justify-center rounded-full px-8 text-sm font-semibold uppercase tracking-[1.5px] text-white disabled:cursor-not-allowed disabled:opacity-60 ${focus}`;

export const btnSecondary = `inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--color-primary)] px-8 text-sm font-semibold uppercase tracking-[1.5px] text-[var(--color-link)] transition-all duration-[300ms] ease-in-out hover:-translate-y-0.5 hover:bg-[var(--color-primary)] hover:text-white ${focus}`;

export const btnOnDark = `inline-flex min-h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold uppercase tracking-[1.5px] text-[var(--color-bg)] transition-all duration-[300ms] ease-in-out hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export const input = `min-h-12 w-full rounded-[var(--radius-default)] border border-white/15 bg-[var(--color-surface-alt)] px-4 text-base text-[var(--color-text)] placeholder:text-[var(--color-secondary)]/75 transition-colors duration-[300ms] ease-in-out focus:border-[var(--color-primary)] ${focus}`;

export const label = "mb-2 block text-base font-medium text-white";
