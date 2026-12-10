import { BadgeCheck, CheckCircle2, Clock3, Compass, Handshake, IndianRupee, LayoutDashboard, Users } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import LazyVideo from "@/components/home/LazyVideo";
import { emi, formatINR } from "@/lib/emi";
import { loanStages, platforms } from "@/lib/site";
import { display } from "@/lib/ui";

const glass =
  "rounded-[calc(var(--radius-default)*4)] border border-white/10 bg-[#1C1B22]/95 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.85)] backdrop-blur";

// Illustrative figures for the mockups, computed rather than typed in.
const EXAMPLE = { principal: 45_00_000, rate: 8.5, years: 20 };
const exampleEmi = emi(EXAMPLE.principal, EXAMPLE.rate, EXAMPLE.years * 12);

/* ------------------------------------------------------------------ */
/* Hero: loan application screen + two floating cards.                 */
/* Reference timing: main image fadeInRight, card fadeInUp, icon box   */
/* fadeInUp after 200ms.                                               */
/* ------------------------------------------------------------------ */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-4 sm:pb-16">
      <div aria-hidden="true" className="absolute right-6 top-10 h-72 w-72 rounded-full bg-[var(--color-primary)]/25 blur-[90px]" />

      {/* Main card sits right; the two small cards sit in the free space on the left so they never cover its figures. */}
      <FadeIn direction="right">
        <div className={`${glass} relative ml-auto w-full max-w-[340px] rounded-[34px] p-5 sm:max-w-[300px] sm:p-6 xl:max-w-[340px]`} role="img" aria-label="Example home loan application screen">
          <div className="flex items-center justify-between text-xs text-[var(--color-secondary)]">
            <span className="font-semibold text-white">Relic One</span>
            <span className="rounded-full bg-[var(--color-primary)]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-link)]">Example</span>
          </div>
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-[var(--color-secondary)]">Home loan</p>
          <p className={`${display} mt-1 text-3xl font-semibold text-white`}>{formatINR(EXAMPLE.principal)}</p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-black/30 p-3">
              <p className="text-[11px] text-[var(--color-secondary)]">Estimated EMI</p>
              <p className="mt-1 text-base font-semibold text-white">{formatINR(exampleEmi)}</p>
            </div>
            <div className="rounded-2xl bg-black/30 p-3">
              <p className="text-[11px] text-[var(--color-secondary)]">Tenure</p>
              <p className="mt-1 text-base font-semibold text-white">{EXAMPLE.years} years</p>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-[11px] text-[var(--color-secondary)]">
              <span>Application progress</span>
              <span className="text-[var(--color-link)]">Lender match</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[66%] rounded-full bg-gradient-to-r from-[#8176FF] to-[#6B5EFF]" />
            </div>
          </div>

          <ul className="mt-5 space-y-2.5 text-sm">
            {loanStages.slice(0, 4).map((s, i) => (
              <li key={s.name} className="flex items-center gap-2.5">
                {i < 3 ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-link)]" aria-hidden="true" />
                ) : (
                  <Clock3 className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                )}
                <span className={i < 3 ? "text-white" : "text-[var(--color-secondary)]"}>{s.name}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[10px] text-[var(--color-secondary)]">
            Illustrative only: {EXAMPLE.rate}% p.a. example rate, not an offer.
          </p>
        </div>
      </FadeIn>

      <FadeIn direction="up" className="mt-4 sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-56">
        <div className={`${glass} animate-bob-hover flex items-center gap-3 p-4`}>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <BadgeCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Loan sanctioned</p>
            <p className="text-xs text-[var(--color-secondary)]">Terms shared by the lender</p>
          </div>
        </div>
      </FadeIn>

      <FadeIn direction="up" delay={200} className="mt-4 sm:absolute sm:left-0 sm:top-16 sm:mt-0 sm:w-44 xl:w-52">
        <div className="animate-bob-hover rounded-[calc(var(--radius-default)*4)] bg-gradient-to-br from-[#8176FF] to-[#6B5EFF] p-4 shadow-[0_20px_45px_-15px_rgba(107,94,255,0.7)]">
          <Compass className="h-6 w-6 text-white" aria-hidden="true" />
          <p className={`${display} mt-3 text-base font-semibold text-white`}>Guided process</p>
          <p className="mt-1 text-xs text-white/85">One team from application to disbursal.</p>
        </div>
      </FadeIn>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Track every step" phone: the application timeline.                 */
/* ------------------------------------------------------------------ */
export function TrackerPhone() {
  const current = 4; // index of the stage in progress
  return (
    <FadeIn direction="left">
      <div className="relative mx-auto w-full max-w-[360px]">
        <div aria-hidden="true" className="absolute -left-8 top-1/4 h-64 w-64 rounded-full bg-[var(--color-primary)]/20 blur-[90px]" />
        <div className={`${glass} relative rounded-[40px] p-3`} role="img" aria-label="Example loan application tracker showing six stages">
          <div className="rounded-[32px] bg-[#131317] px-5 pb-6 pt-4">
            <div aria-hidden="true" className="mx-auto h-1.5 w-16 rounded-full bg-white/15" />
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-[var(--color-secondary)]">Application tracker</p>
            <p className={`${display} mt-1 text-xl font-semibold text-white`}>Loan against property</p>
            <ol className="relative mt-6 space-y-5 border-l border-white/10 pl-6">
              {loanStages.map((s, i) => {
                const done = i < current;
                const active = i === current;
                return (
                  <li key={s.name} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-[#131317] ${
                        done ? "bg-[var(--color-primary)]" : active ? "bg-[var(--color-accent)]" : "bg-white/15"
                      }`}
                    >
                      {done && <CheckCircle2 className="h-4 w-4 text-white" />}
                    </span>
                    <p className={`text-sm font-semibold ${done || active ? "text-white" : "text-[var(--color-secondary)]"}`}>
                      {s.name}
                      {active && <span className="ml-2 rounded-full bg-[var(--color-accent)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--color-accent)]">In progress</span>}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--color-secondary)]">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/* Channel partner collage. Reference timing: base shape static, main  */
/* card fadeInUp, floating card fadeIn (slow) after 400ms.             */
/* ------------------------------------------------------------------ */
const referrals = [
  { client: "Home loan", stage: "Documents", tone: "text-[var(--color-accent)] bg-[var(--color-accent)]/10" },
  { client: "Car loan", stage: "Sanctioned", tone: "text-[var(--color-link)] bg-[var(--color-primary)]/15" },
  { client: "Loan against property", stage: "Disbursed", tone: "text-emerald-300 bg-emerald-400/10" },
];

export function PartnerVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[500px] sm:pb-14 sm:pr-8">
      <div aria-hidden="true" className="absolute inset-x-6 top-6 bottom-0 rounded-full bg-gradient-to-br from-[#8176FF]/35 via-[#534D9F]/20 to-transparent blur-2xl sm:inset-x-10" />

      <FadeIn direction="up">
        <div className={`${glass} relative p-5 sm:p-7`} role="img" aria-label="Example channel partner dashboard">
          <div className="flex items-center justify-between">
            <p className={`${display} text-base font-semibold text-white`}>Partner dashboard</p>
            <LayoutDashboard className="h-5 w-5 text-[var(--color-link)]" aria-hidden="true" />
          </div>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { k: "Referrals", v: "12", Icon: Users },
              { k: "In progress", v: "7", Icon: Clock3 },
              { k: "Disbursed", v: "5", Icon: IndianRupee },
            ].map(({ k, v, Icon }) => (
              <div key={k} className="rounded-2xl bg-black/30 p-3">
                <Icon className="h-4 w-4 text-[var(--color-link)]" aria-hidden="true" />
                <p className={`${display} mt-2 text-xl font-semibold text-white`}>{v}</p>
                <p className="text-[11px] text-[var(--color-secondary)]">{k}</p>
              </div>
            ))}
          </div>
          <ul className="mt-5 space-y-2.5">
            {referrals.map((r) => (
              <li key={r.client} className="flex items-center justify-between gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-3 text-sm">
                <span className="text-white">{r.client}</span>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${r.tone}`}>{r.stage}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[10px] text-[var(--color-secondary)]">Example figures for illustration.</p>
        </div>
      </FadeIn>

      <FadeIn direction="fade" slow delay={400} className="mt-4 sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-60">
        <div className="animate-bob-hover flex items-center gap-3 rounded-[calc(var(--radius-default)*4)] bg-gradient-to-br from-[#8176FF] to-[#6B5EFF] p-4 shadow-[0_20px_45px_-15px_rgba(107,94,255,0.7)]">
          <Handshake className="h-8 w-8 shrink-0 text-white" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-white">Payout tracked</p>
            <p className="text-xs text-white/85">Every referral, visible in the CRM</p>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Platforms collage: Relic One walkthrough in a browser frame plus a  */
/* floating Relic Pro card. Same timing as the partner collage.             */
/* ------------------------------------------------------------------ */
export function PlatformVisual() {
  const [one, pro] = platforms;
  return (
    <div className="relative mx-auto w-full max-w-[560px] sm:pb-16">
      <div aria-hidden="true" className="absolute -right-10 top-0 h-72 w-72 rounded-full bg-[var(--color-primary)]/20 blur-[100px]" />

      <FadeIn direction="up">
        <figure className="relative overflow-hidden rounded-[calc(var(--radius-default)*3)] border border-[var(--color-primary)]/30 bg-[var(--color-surface)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-[#111116] px-4 py-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E05575]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate rounded-full bg-white/5 px-3 py-1 text-xs text-[var(--color-secondary)]">{one.host}</span>
          </div>
          <LazyVideo
            src="/video/relic-os-walkthrough.mp4"
            label={`${one.name} walkthrough: dashboard, loan products and schemes`}
            className="aspect-video w-full bg-[radial-gradient(60%_80%_at_70%_20%,rgba(129,118,255,0.18),transparent_70%),#0f0f13] object-cover"
          />
          <figcaption className="sr-only">{one.name} walkthrough</figcaption>
        </figure>
      </FadeIn>

      <FadeIn direction="fade" slow delay={400} className="mt-4 sm:absolute sm:bottom-0 sm:left-6 sm:mt-0 sm:w-64">
        <div className={`${glass} animate-bob-hover p-4`}>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-secondary)]">Also on</p>
          <p className={`${display} mt-1 text-lg font-semibold text-white`}>{pro.name}</p>
          <p className="text-xs text-[var(--color-link)]">{pro.host}</p>
        </div>
      </FadeIn>
    </div>
  );
}
