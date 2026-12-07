import type { LucideIcon } from "lucide-react";
import { textMuted } from "@/lib/ui";

/**
 * Icon + title + description block used in the "Manage Everything" / feature
 * rows. `align="row"` places the icon to the left (about/home mission blocks);
 * `align="center"` stacks it centred (services feature strip).
 */
export default function FeatureItem({
  icon: Icon,
  title,
  description,
  align = "row",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  align?: "row" | "center";
}) {
  const circle = (
    <span className="animate-bob-hover inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8c80ff] to-[var(--color-primary)] text-white shadow-[0_10px_25px_-8px_rgba(118,105,254,0.65)]">
      <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );

  if (align === "center") {
    return (
      <div className="flex flex-col items-center text-center">
        {circle}
        <h3 className="mt-5 font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-link)]">{title}</h3>
        <p className={`mt-2 max-w-xs text-base ${textMuted}`}>{description}</p>
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      {circle}
      <div>
        <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[var(--color-link)]">{title}</h3>
        <p className={`mt-1 text-base ${textMuted}`}>{description}</p>
      </div>
    </div>
  );
}
