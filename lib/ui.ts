export const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245FD6]";

export const serif = "font-[family-name:var(--font-serif)]";
export const roboto = "font-[family-name:var(--font-roboto)]";

export const container = "mx-auto w-full max-w-[1200px] px-5 md:px-8";

export const h2 = `${serif} text-[32px] leading-10 font-medium text-[#172B25] md:text-[44px] md:leading-[52px]`;

export const h3 = `${serif} text-[22px] leading-[30px] font-medium text-[#172B25] md:text-2xl md:leading-8`;

export const cardHover =
  "transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#A68A56] hover:shadow-[0_14px_30px_-14px_rgba(23,63,53,0.28)]";

export const card = "rounded-xl border border-[#D7DED7] bg-white p-6 md:p-8";

export const btnPrimary = `inline-flex min-h-12 items-center justify-center rounded-lg bg-[#173F35] px-6 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#0F3028] disabled:cursor-not-allowed disabled:opacity-60 ${focus}`;

export const btnSecondary = `inline-flex min-h-12 items-center justify-center rounded-lg border border-[#173F35] px-6 text-base font-semibold text-[#173F35] transition-colors duration-150 hover:bg-[#E8EEE7] ${focus}`;

export const btnOnDark = `inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 text-base font-semibold text-[#173F35] transition-colors duration-150 hover:bg-[#E8EEE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`;

export const input = `min-h-12 w-full rounded-lg border border-[#748078] bg-white px-4 text-base text-[#172B25] ${focus}`;

export const label = "mb-2 block text-base font-medium text-[#172B25]";
