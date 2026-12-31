import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import VideoHead from "@/components/VideoHead";
import { industries, videos } from "@/lib/site";
import Letters from "@/components/Letters";

export const metadata: Metadata = {
  title: "Industries",
  description: "Mining, crushing and screening, coal washeries, mineral beneficiation, steel and power.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
        <section id="industries" className="sec" aria-labelledby="industries-title">
          <VideoHead src={videos.industries}>
            <p className="eyebrow">Industries</p>
            <Letters as="h1" className="display" id="industries-title">
              Built for mines and heavy industry.
            </Letters>
            <p className="lede">
              Places where one stopped machine or one wrong stock figure costs a
              full shift.
            </p>
          </VideoHead>

          <div className="wrap sec-body">
            <ul className="inds">
              {industries.map((ind, i) => (
                <li key={ind.title}>
                  <Reveal delay={(i % 3) * 80}>
                    <span className="inds-no">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{ind.title}</h3>
                    <p>{ind.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
  );
}
