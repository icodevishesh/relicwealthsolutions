export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8075ff]";

export const serif = "font-[family-name:var(--font-serif)]";
export const roboto = "font-[family-name:var(--font-roboto)]";
export const display = "font-[family-name:var(--font-display)]";

export const container = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

/** Accent + neutral text helpers for the dark theme. */
export const accent = "#8075ff";
export const textMuted = "text-[#9a9aa6]";
export const eyebrow = "text-sm font-semibold uppercase tracking-[0.2em] text-[#8075ff]";

export const h2 = `${display} text-[30px] leading-[1.15] font-bold tracking-tight text-white md:text-[42px]`;

export const h3 = `${display} text-xl leading-tight font-semibold text-white md:text-2xl`;

export const card = "rounded-2xl border border-white/[0.07] bg-[#1b1b20] p-6 md:p-8";

export const cardHover =
  "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#8075ff]/50 hover:shadow-[0_20px_45px_-22px_rgba(128,117,255,0.55)]";

export const btnPrimary = `inline-flex min-h-12 items-center justify-center rounded-full bg-[#8075ff] px-7 text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-150 hover:bg-[#6f63f5] disabled:cursor-not-allowed disabled:opacity-60 ${focus}`;

export const btnSecondary = `inline-flex min-h-12 items-center justify-center rounded-full border border-[#8075ff] px-7 text-sm font-semibold uppercase tracking-wider text-[#8075ff] transition-colors duration-150 hover:bg-[#8075ff] hover:text-white ${focus}`;

export const btnOnDark = `inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-semibold uppercase tracking-wider text-[#151517] transition-colors duration-150 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export const input = `min-h-12 w-full rounded-lg border border-white/15 bg-[#121214] px-4 text-base text-white placeholder:text-[#6f6f7a] ${focus}`;

export const label = "mb-2 block text-base font-medium text-white";
