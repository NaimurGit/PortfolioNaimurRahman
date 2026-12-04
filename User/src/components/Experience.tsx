import { MapPin } from "lucide-react";
import type { Experience as ExperienceItem } from "../lib/types";

export default function Experience({ experience }: { experience: ExperienceItem[] }) {
  if (experience.length === 0) return null;

  return (
    <section id="experience" className="section-anchor py-20">
      <div className="container-page">
        <p className="eyebrow">Where I&apos;ve worked</p>
        <h2 className="section-title mt-3">Experience &amp; training</h2>

        <ol className="relative mt-9 space-y-4 border-l border-white/10 pl-6">
          {experience.map((item) => (
            <li key={item._id} className="relative">
              <span className="absolute -left-[31px] top-2 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-ink-950 bg-accent-400 ring-4 ring-accent-400/15" />
              <div className="glass-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className="eyebrow">{item.type}</span>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-white">
                      {item.role} <span className="text-slate-500">·</span>{" "}
                      <span className="text-accent-300">{item.company}</span>
                    </h3>
                  </div>
                  {item.period && <span className="chip shrink-0">{item.period}</span>}
                </div>

                {item.location && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin size={12} />
                    {item.location}
                  </p>
                )}

                {item.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.summary}</p>
                )}

                {item.bullets.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5 text-sm text-slate-400">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
