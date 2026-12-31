import type { Solution } from "@/lib/site";
import VideoHead from "./VideoHead";
import Reveal from "./Reveal";
import DemoLink from "./DemoLink";
import Letters from "@/components/Letters";

/** One solution block: video head, list of services, live demo, steps and a button. */
export default function SolutionSection({
  solution: s,
  video,
  demo,
  flip,
}: {
  solution: Solution;
  video: string;
  demo: React.ReactNode;
  flip?: boolean;
}) {
  return (
    <section id={s.id} className="sec" aria-labelledby={`${s.id}-title`}>
      <VideoHead src={video}>
        <p className="eyebrow">
          <span>{s.no}</span>
          {s.title}
        </p>
        <Letters as="h1" className="display" id={`${s.id}-title`}>
          {s.headline}
        </Letters>
        <p className="lede">{s.short}</p>
      </VideoHead>

      <div className="wrap sec-body">
        <div className={`split${flip ? " split--flip" : ""}`}>
          <Reveal>
            <p className="intro">{s.intro}</p>
            <ul className="caps">
              {s.items.map((it) => (
                <li key={it.title}>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="sticky">{demo}</Reveal>
        </div>

        <Reveal>
          <ol className="steps" aria-label={`${s.title} workflow`}>
            {s.steps.map((step, i) => (
              <li key={step}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="sol-foot">
          <p className="note">{s.note}</p>
          <DemoLink interest={s.title}>{s.cta}</DemoLink>
        </div>
      </div>
    </section>
  );
}
