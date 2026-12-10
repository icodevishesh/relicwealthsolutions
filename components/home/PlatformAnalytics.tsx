"use client";

// Restored from the build cache after the original file was deleted with the
// old scroll-film sections. Data, copy and styling match the previous version.

import { useEffect, useRef } from "react";
import {
  Chart,
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import FadeIn from "@/components/FadeIn";
import SectionHeading from "@/components/SectionHeading";
import { card, container, display, textMuted } from "@/lib/ui";

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
);

// ILLUSTRATIVE FIGURES: replace with real, approved numbers before relying on them.
const KPIS = [
  { val: "2,480", unit: "leads", label: "Total Leads Sent", trend: "↑ 18% vs last month", up: true },
  { val: "1,426", unit: "approved", label: "Approved Loans", trend: "↑ 57.5% conversion · +14% MoM", up: true },
  { val: "382", unit: "rejected", label: "Rejected Applications", trend: "↓ 15.4% rejection · -3.2% YoY", up: false },
  { val: "₹1,420", unit: "Cr", label: "Total Loan Value Processed", trend: "↑ 23% YoY", up: true },
  { val: "₹2.84", unit: "Cr", label: "Total Commission Earned", trend: "↑ 26% YoY", up: true },
  { val: "₹42.5", unit: "L", label: "Pending Commission", trend: "↓ 12% vs last month · 3 payouts", up: false },
];

const CHART_CARDS = [
  { key: "donut", title: "Loan Type Distribution", sub: "By application volume across product lines", delay: 0 },
  { key: "funnel", title: "Application Funnel", sub: "Conversion from lead to disbursement", delay: 80 },
  { key: "lender", title: "Commission by Lender Type", sub: "Monthly revenue split across lender categories", delay: 120 },
  { key: "trend", title: "Monthly Disbursement Volume", sub: "Loan value disbursed in ₹ Lakhs", delay: 160 },
] as const;

type ChartKey = (typeof CHART_CARDS)[number]["key"];

const legendPosition = () => (window.innerWidth < 640 ? "bottom" : "right") as "bottom" | "right";

export default function PlatformAnalytics() {
  const donutRef = useRef<HTMLCanvasElement>(null);
  const funnelRef = useRef<HTMLCanvasElement>(null);
  const lenderRef = useRef<HTMLCanvasElement>(null);
  const trendRef = useRef<HTMLCanvasElement>(null);
  const refs: Record<ChartKey, React.RefObject<HTMLCanvasElement | null>> = {
    donut: donutRef,
    funnel: funnelRef,
    lender: lenderRef,
    trend: trendRef,
  };

  useEffect(() => {
    Chart.defaults.color = "#818A91";
    Chart.defaults.font.family = "Work Sans, sans-serif";
    const gridColor = "rgba(255,255,255,0.06)";
    const charts: { destroy: () => void }[] = [];
    let donutChart: Chart<"doughnut"> | null = null;

    if (donutRef.current) {
      donutChart = new Chart(donutRef.current, {
        type: "doughnut",
        data: {
          labels: ["Home Loan", "Personal Loan", "Business Loan", "Car Loan", "LAP"],
          datasets: [
            {
              data: [35, 28, 20, 10, 7],
              backgroundColor: ["#FFC402", "#7669FE", "#3ECFB2", "#5B9CF6", "#E05575"],
              borderColor: "#1b1b20",
              borderWidth: 3,
              hoverOffset: 8,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: "62%",
          plugins: {
            legend: {
              position: legendPosition(),
              labels: { color: "#D4D4D4", boxWidth: 12, padding: 12, font: { size: 12 } },
            },
          },
        },
      });
      charts.push(donutChart);
    }

    if (funnelRef.current) {
      charts.push(
        new Chart(funnelRef.current, {
          type: "bar",
          data: {
            labels: ["Leads", "Docs Collected", "Under Review", "Submitted", "Approved", "Disbursed"],
            datasets: [
              {
                label: "Applications",
                data: [100, 84, 70, 58, 44, 38],
                backgroundColor: [
                  "rgba(118,105,254,0.85)",
                  "rgba(118,105,254,0.7)",
                  "rgba(118,105,254,0.55)",
                  "rgba(255,196,2,0.75)",
                  "rgba(62,207,178,0.85)",
                  "#34D399",
                ],
                borderRadius: 6,
                borderSkipped: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: "y",
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { color: gridColor }, ticks: { color: "#818A91" } },
              y: { grid: { display: false }, ticks: { color: "#D4D4D4", font: { size: 12 } } },
            },
          },
        }),
      );
    }

    if (lenderRef.current) {
      charts.push(
        new Chart(lenderRef.current, {
          type: "bar",
          data: {
            // Generic lender categories: no named institutions.
            labels: ["Private Banks", "PSU Banks", "NBFCs", "Housing Finance", "Small Finance Banks", "Fintech Lenders"],
            datasets: [
              {
                label: "Commission (₹ Thousands)",
                data: [182, 156, 98, 74, 52, 44],
                backgroundColor: "rgba(118,105,254,0.75)",
                hoverBackgroundColor: "#FFC402",
                borderRadius: 6,
                borderSkipped: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: "#D4D4D4", font: { size: 11 } } },
              y: { grid: { color: gridColor }, ticks: { color: "#818A91", callback: (v) => `₹${v}K` } },
            },
          },
        }),
      );
    }

    if (trendRef.current) {
      charts.push(
        new Chart(trendRef.current, {
          type: "line",
          data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [
              {
                label: "Disbursement (₹ Lakhs)",
                data: [420, 380, 510, 490, 620, 580, 700, 740, 690, 820, 790, 910],
                borderColor: "#3ECFB2",
                backgroundColor: "rgba(62, 207, 178, 0.16)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#FFC402",
                pointRadius: 4,
                pointHoverRadius: 6,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { color: "#818A91" } },
              y: { grid: { color: gridColor }, ticks: { color: "#818A91", callback: (v) => `₹${v}L` } },
            },
          },
        }),
      );
    }

    // Move the doughnut legend below the chart on small screens.
    const onResize = () => {
      const legend = donutChart?.options.plugins?.legend;
      if (!donutChart || !legend) return;
      const nextPos = legendPosition();
      if (legend.position !== nextPos) {
        legend.position = nextPos;
        donutChart.update("none");
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      charts.forEach((c) => c.destroy());
    };
  }, []);

  return (
    <section id="analytics" className={`scroll-mt-24 border-t border-white/5 bg-[var(--color-bg)] pb-16 pt-12 lg:pb-24 lg:pt-16`}>
      <div className={container}>
        <SectionHeading
          align="center"
          eyebrow="Analytics & Channel KPIs"
          title="Business Performance at a Glance"
          lead="Illustrative platform metrics showing how Relic One tracks loan distribution, funnel conversion, and partner payouts."
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          {CHART_CARDS.map((c) => (
            <FadeIn key={c.key} delay={c.delay} className="min-w-0">
              <div className={`${card} overflow-hidden`}>
                <h3 className={`${display} text-base font-bold text-white`}>{c.title}</h3>
                <p className={`mt-1 text-xs ${textMuted}`}>{c.sub}</p>
                <div className="relative mt-4 h-52 w-full min-w-0 sm:mt-5 sm:h-64 lg:h-72">
                  <canvas ref={refs[c.key]} role="img" aria-label={`${c.title}: ${c.sub}`} />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Channel Partner KPIs */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-3">
          {KPIS.map((k, idx) => (
            <FadeIn key={k.label} delay={idx * 60} className="h-full">
              <div className="animate-bob-hover rounded-[calc(var(--radius-default)*3)] border border-white/[0.08] h-full bg-[var(--color-surface)] p-4 sm:p-6">
                <p className={`${display} text-2xl font-bold tracking-tight text-white sm:text-4xl md:text-[42px]`}>
                  {k.val} <span className="mt-0.5 block text-sm font-normal text-[var(--color-secondary)] sm:mt-0 sm:inline sm:text-lg">{k.unit}</span>
                </p>
                <p className={`mt-1 text-sm ${textMuted}`}>{k.label}</p>
                <p className={`mt-2 text-xs font-semibold ${k.up ? "text-emerald-400" : "text-[var(--color-accent)]"}`}>{k.trend}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
