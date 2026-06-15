"use client";

import { Headphones, Mic, TrendingUp } from "lucide-react";

const cards = [
  {
    key: "audio-first",
    title: "Audio-First Format",
    description: "Sessions utilize audio primarily to reduce user anxiety. Video is optional.",
    icon: Headphones,
  },
  {
    key: "authorized-host",
    title: "Authorized Host",
    description: "Only Verified Admins, AI Avatars, or Certified Health Coaches can host.",
    icon: Mic,
  },
  {
    key: "instant-huddles",
    title: "Instant Huddles",
    description: "AI triggers instant huddles if multiple users are active and seeking support on the same topic.",
    icon: TrendingUp,
  },
] as const;

export function LiveSessionHighlights() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article key={card.key} className="rounded-[8px] bg-[#EEF0FE] p-3">
            <Icon className="size-5 text-[#3D6CF5]" strokeWidth={1.7} />
            <h3 className="mt-3 text-sm font-medium text-[#060707]">{card.title}</h3>
            <p className="mt-1 text-xs leading-[1.2] text-[#73777C]">
              {card.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}
