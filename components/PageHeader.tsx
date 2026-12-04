import FadeIn from "@/components/FadeIn";
import { container, serif } from "@/lib/ui";

export default function PageHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <section className="border-b border-[#D7DED7] bg-[#E8EEE7]">
      <div className={`${container} py-12 md:py-20`}>
        <FadeIn>
          <p className="text-sm font-semibold uppercase tracking-widest text-[#173F35]">{eyebrow}</p>
          <h1 className={`${serif} mt-4 max-w-3xl text-[40px] leading-[46px] font-medium text-[#172B25] md:text-[56px] md:leading-[62px]`}>
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-2xl text-lg text-[#52615A] md:text-xl md:leading-[30px]">{lead}</p>}
        </FadeIn>
      </div>
    </section>
  );
}
