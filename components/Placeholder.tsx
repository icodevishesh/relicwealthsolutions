import { ImageIcon } from "lucide-react";

/**
 * Clean image placeholder container. Keeps the exact footprint (aspect ratio,
 * rounding, border) a real image will occupy, so photos can be dropped in later
 * without touching the layout. Replace with next/image using the same wrapper.
 */
export default function Placeholder({
  className = "",
  rounded = "rounded-3xl",
  label,
}: {
  className?: string;
  rounded?: string;
  label?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden border border-white/10 bg-[#1b1b20] ${rounded} ${className}`}
    >
      <div className="flex flex-col items-center gap-2 text-[#5a5a66]">
        <ImageIcon className="h-9 w-9" strokeWidth={1.5} />
        {label && <span className="px-4 text-center text-xs uppercase tracking-widest">{label}</span>}
      </div>
    </div>
  );
}
