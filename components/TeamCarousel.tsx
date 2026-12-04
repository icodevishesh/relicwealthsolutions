"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { cardHover, focus, h3 } from "@/lib/ui";

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

function TeamCard({
  member,
  sizes,
  showBio,
  onToggleBio,
}: {
  member: TeamMember;
  sizes: string;
  showBio?: boolean;
  onToggleBio?: () => void;
}) {
  return (
    <div
      tabIndex={0}
      onClick={onToggleBio}
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#D7DED7] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#245FD6] ${cardHover}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E8EEE7]">
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 flex flex-col justify-end bg-[#173F35]/92 p-5 text-[#F7F6F2] transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 ${
            showBio ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-sm leading-relaxed">{member.bio}</p>
        </div>
      </div>
      <div className="p-5 text-center">
        <h3 className={h3}>{member.name}</h3>
        <p className="mt-1 text-base text-[#52615A]">{member.role}</p>
      </div>
    </div>
  );
}

export default function TeamCarousel({ members }: { members: TeamMember[] }) {
  const [index, setIndex] = useState(0);
  const [activeBio, setActiveBio] = useState<string | null>(null);
  const total = members.length;

  const go = useCallback(
    (next: number) => {
      setActiveBio(null);
      setIndex(((next % total) + total) % total);
    },
    [total],
  );
  const prev = useCallback(() => go(index - 1), [go, index]);
  const next = useCallback(() => go(index + 1), [go, index]);

  return (
    <>
      {/* Phone view carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Our team"
        className="mt-10 sm:hidden"
      >
        <div className="overflow-hidden">
          <ul
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {members.map((m, i) => (
              <li
                key={m.name}
                className="w-full shrink-0"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${total}`}
              >
                <TeamCard
                  member={m}
                  sizes="100vw"
                  showBio={activeBio === m.name}
                  onToggleBio={() => setActiveBio((cur) => (cur === m.name ? null : m.name))}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose team member">
            {members.map((m, i) => (
              <button
                key={m.name}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Show ${m.name}`}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all duration-200 ${focus} ${
                  i === index ? "w-6 bg-[#173F35]" : "w-2.5 bg-[#C3CDC4] hover:bg-[#9FAFA2]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous team member"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#173F35] text-[#173F35] transition-colors hover:bg-[#E8EEE7] ${focus}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next team member"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#173F35] text-[#173F35] transition-colors hover:bg-[#E8EEE7] ${focus}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Tablet / desktop grid */}
      <ul className="mt-10 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
        {members.map((m, i) => (
          <li key={m.name}>
            <FadeIn delay={i * 80} className="h-full">
              <TeamCard
                member={m}
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </FadeIn>
          </li>
        ))}
      </ul>
    </>
  );
}
