import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import VideoHead from "@/components/VideoHead";
import { approach, audiences, site, videos } from "@/lib/site";
import Letters from "@/components/Letters";

export const metadata: Metadata = {
  title: "About",
  description: "ODIRA LABS is an industrial technology company in Odisha. Our vision and how we work.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
        <section id="about" className="sec" aria-labelledby="about-title">
          <VideoHead src={videos.about}>
            <p className="eyebrow">About ODIRA LABS</p>
            <Letters as="h1" className="display" id="about-title">
              Built around plant teams.
            </Letters>
            <p className="lede">
              ODIRA stands for {site.fullForm}. We are an industrial technology
              company based in Odisha, India.
            </p>
          </VideoHead>

          <div className="wrap sec-body">
            <div className="about">
              <Reveal>
                <h3 className="about-h">Our vision</h3>
                <p className="intro">
                  Indian mines and plants already produce a great deal of data.
                  Our work is to connect it, so the people who run the site can
                  decide sooner and with more confidence.
                </p>
                <h3 className="about-h">Who we work with</h3>
                <ul className="aud">
                  {audiences.map((a) => (
                    <li key={a.who}>
                      <strong>{a.who}</strong>
                      <span>{a.what}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={120}>
                <h3 className="about-h">How we work</h3>
                <ol className="approach">
                  {approach.map((a, i) => (
                    <li key={a.title}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h4>{a.title}</h4>
                        <p>{a.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </section>
  );
}
