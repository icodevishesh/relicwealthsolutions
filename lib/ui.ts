export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]";

export const serif = "font-[family-name:var(--font-serif)]";
export const bodyFont = "font-[family-name:var(--font-body)]";
export const display = "font-[family-name:var(--font-heading)]";

export const container = "mx-auto w-full max-w-[var(--container-width)] px-4 sm:px-6 md:px-8";
export const sectionPad = "py-12 sm:py-16 md:py-[var(--section-spacing)]";
/** Homepage section rhythm: even spacing so neighbouring sections sit about 96–128px apart. */
export const sectionY = "py-12 lg:py-16";

/** Accent + neutral text helpers for the dark theme. */
export const accent = "#7669FE";
export const goldAccent = "#FFC402";
export const textMuted = "text-[var(--color-secondary)]";
export const linkClass =
  "text-[var(--color-link)] underline-offset-4 transition-colors duration-[300ms] ease-in-out hover:text-white hover:underline";
export const eyebrow =
  "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]";

export const h1 = `${display} text-[length:var(--font-size-h1)] leading-[1.1] font-bold tracking-tight text-white`;

export const h2 = `${display} text-[length:var(--font-size-h2)] leading-[1.15] font-bold tracking-tight text-white`;

export const h3 = `${display} text-lg leading-tight font-semibold text-white sm:text-xl md:text-2xl`;

export const card =
  "rounded-[calc(var(--radius-default)*3)] border border-white/[0.08] bg-[var(--color-surface)] p-5 sm:p-6 md:p-8";

export const cardHover =
  "transition-[transform,border-color,box-shadow] duration-[300ms] ease-out active:scale-[0.99] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--color-primary)]/60 [@media(hover:hover)]:hover:shadow-[0_20px_45px_-22px_rgba(118,105,254,0.55)]";

export const btnPrimary = `btn-gradient inline-flex min-h-11 sm:min-h-12 items-center justify-center rounded-full px-6 sm:px-8 text-xs sm:text-sm font-semibold uppercase tracking-[1.5px] text-white disabled:cursor-not-allowed disabled:opacity-60 ${focus}`;

export const btnSecondary = `inline-flex min-h-11 sm:min-h-12 items-center justify-center rounded-full border border-[var(--color-primary)] px-6 sm:px-8 text-xs sm:text-sm font-semibold uppercase tracking-[1.5px] text-[var(--color-link)] transition-[transform,background-color,color] duration-[300ms] ease-out active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:bg-[var(--color-primary)] [@media(hover:hover)]:hover:text-white ${focus}`;

export const btnOnDark = `inline-flex min-h-11 sm:min-h-12 items-center justify-center rounded-full bg-white px-6 sm:px-8 text-xs sm:text-sm font-semibold uppercase tracking-[1.5px] text-[var(--color-bg)] transition-[transform,background-color] duration-[300ms] ease-out active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export const input = `min-h-12 w-full rounded-[var(--radius-default)] border border-white/15 bg-[var(--color-surface-alt)] px-4 text-base text-[var(--color-text)] placeholder:text-[var(--color-secondary)]/75 transition-colors duration-[300ms] ease-in-out focus:border-[var(--color-primary)] ${focus}`;

export const label = "mb-2 block text-base font-medium text-white";
