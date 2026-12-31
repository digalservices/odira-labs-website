// import type { Metadata } from "next";
// import Link from "next/link";
// import VideoHead from "@/components/VideoHead";
// import DemoLink from "@/components/DemoLink";
// import Reveal from "@/components/Reveal";
// import HeroVisual from "@/components/HeroVisual";
// import SolutionCard from "@/components/SolutionCard";
// import CountUp from "@/components/CountUp";
// import HomeWorkflow from "@/components/HomeWorkflow";
// import { home, industries, site, solutions, videos } from "@/lib/site";
// import Letters from "@/components/Letters";

// export const metadata: Metadata = { alternates: { canonical: "/" } };

// const offerings = solutions.reduce((n, s) => n + s.items.length, 0);

// export default function Home() {
//   return (
//     <>
//       {/* 1. Hero */}
//       <VideoHead src={videos.home} tall>
//         <div className="hero">
//           <div className="hero-copy">
//             <p className="hero-tag">{site.tagline}</p>
//             <Letters as="h1" className="display hero-h1">
//               {home.hero.titleStart} <em>{home.hero.titleMark}</em>
//             </Letters>
//             <p className="lede">{home.hero.lede}</p>
//             <div className="actions">
//               <DemoLink>Book a Demo</DemoLink>
//               <Link className="btn btn--ghost" href="/solutions">
//                 Explore Solutions
//               </Link>
//             </div>
//           </div>
//           <HeroVisual />
//         </div>

//         <ul className="hstats">
//           <li>
//             <CountUp value={solutions.length} />
//             <span>{home.hero.stats[0]}</span>
//           </li>
//           <li>
//             <CountUp value={offerings} />
//             <span>{home.hero.stats[1]}</span>
//           </li>
//           <li>
//             <CountUp value={industries.length} />
//             <span>{home.hero.stats[2]}</span>
//           </li>
//         </ul>
//       </VideoHead>

//       {/* 2. Four solution cards */}
//       <section className="sec" aria-labelledby="h-sol">
//         <div className="wrap sec-body">
//           <Reveal className="hhead">
//             <p className="hkick">{home.solutions.kicker}</p>
//             <Letters as="h2" className="display" id="h-sol">
//               {home.solutions.title}
//             </Letters>
//             <p className="lede">{home.solutions.lede}</p>
//           </Reveal>

//           <ul className="hcards">
//             {solutions.map((s, i) => (
//               <li key={s.id}>
//                 <Reveal delay={i * 80}>
//                   <SolutionCard s={s} {...home.solutions.cards[s.id]} />
//                 </Reveal>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* 3. Connected workflow */}
//       <section className="sec sec--band" aria-labelledby="h-flow">
//         <div className="wrap sec-body">
//           <Reveal className="hhead">
//             <p className="hkick">{home.workflow.kicker}</p>
//             <Letters as="h2" className="display" id="h-flow">
//               {home.workflow.title}
//             </Letters>
//             <p className="lede">{home.workflow.lede}</p>
//           </Reveal>
//           <Reveal>
//             <HomeWorkflow />
//           </Reveal>
//           <p className="note hnote">{home.workflow.note}</p>
//         </div>
//       </section>

//       {/* 4. Industries */}
//       <section className="sec" aria-labelledby="h-ind">
//         <div className="wrap sec-body">
//           <Reveal className="hhead hhead--row">
//             <div>
//               <p className="hkick">{home.industries.kicker}</p>
//               <Letters as="h2" className="display" id="h-ind">
//                 {home.industries.title}
//               </Letters>
//             </div>
//             <Link className="hlink" href="/industries">
//               {home.industries.link}
//             </Link>
//           </Reveal>

//           <ul className="inds hinds">
//             {home.industries.list.map((ind, i) => (
//               <li key={ind.title}>
//                 <Reveal delay={(i % 3) * 80}>
//                   <span className="inds-no">{String(i + 1).padStart(2, "0")}</span>
//                   <h3>{ind.title}</h3>
//                   <p>{ind.text}</p>
//                 </Reveal>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* 5. Approach */}
//       <section className="sec sec--band" aria-labelledby="h-app">
//         <div className="wrap sec-body">
//           <div className="about">
//             <Reveal>
//               <p className="hkick">{home.approach.kicker}</p>
//               <Letters as="h2" className="display" id="h-app">
//                 {home.approach.title}
//               </Letters>
//               <ul className="hpills">
//                 {home.approach.pills.map((p) => (
//                   <li key={p}>{p}</li>
//                 ))}
//               </ul>
//               <p className="home-more">
//                 <Link className="hlink" href="/about">
//                   {home.approach.link}
//                 </Link>
//               </p>
//             </Reveal>
//             <Reveal delay={100}>
//               <p className="hkick">{home.approach.audienceKicker}</p>
//               <ul className="aud haud">
//                 {home.approach.audiences.map((a) => (
//                   <li key={a.who}>
//                     <strong>{a.who}</strong>
//                     <span>{a.what}</span>
//                   </li>
//                 ))}
//               </ul>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* 6. Enquiry */}
//       <section className="hcta" aria-labelledby="h-cta">
//         <div className="wrap hcta-row">
//           <div>
//             <Letters as="h2" className="display" id="h-cta">
//               {home.cta.title}
//             </Letters>
//             <p>{home.cta.text}</p>
//           </div>
//           <div className="hcta-actions">
//             <DemoLink className="btn btn--light">Book a Demo</DemoLink>
//             <a
//               className="btn btn--line"
//               href={`https://wa.me/${site.whatsapp}`}
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               Chat on WhatsApp
//             </a>
//             <a className="hcta-mail" href={`mailto:${site.email}`}>
//               {site.email}
//             </a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
import type { Metadata } from "next";
import Link from "next/link";
import VideoHead from "@/components/VideoHead";
import DemoLink from "@/components/DemoLink";
import Reveal from "@/components/Reveal";
import HeroVisual from "@/components/HeroVisual";
import SolutionCard from "@/components/SolutionCard";
import CountUp from "@/components/CountUp";
import HomeWorkflow from "@/components/HomeWorkflow";
import { home, industries, site, solutions, videos } from "@/lib/site";
import Letters from "@/components/Letters";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const offerings = solutions.reduce((n, s) => n + s.items.length, 0);

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <VideoHead src={videos.home} tall>
        <div className="hero">
          <div className="hero-copy">
            <p className="hero-tag">{site.tagline}</p>
            <Letters as="h1" className="display hero-h1">
              {home.hero.titleStart} <em>{home.hero.titleMark}</em>
            </Letters>
            <p className="lede">{home.hero.lede}</p>
            <div className="actions">
              <DemoLink>Book a Demo</DemoLink>
              <Link className="btn btn--ghost" href="/solutions">
                Explore Solutions
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>

        <ul className="hstats">
          <li>
            <CountUp value={solutions.length} />
            <span>{home.hero.stats[0]}</span>
          </li>
          <li>
            <CountUp value={offerings} />
            <span>{home.hero.stats[1]}</span>
          </li>
          <li>
            <CountUp value={industries.length} />
            <span>{home.hero.stats[2]}</span>
          </li>
        </ul>
      </VideoHead>

      {/* 2. Four solution cards */}
      <section className="sec" aria-labelledby="h-sol">
        <div className="wrap sec-body">
          <Reveal className="hhead">
            <p className="hkick">{home.solutions.kicker}</p>
            <Letters as="h2" className="display" id="h-sol">
              {home.solutions.title}
            </Letters>
            <p className="lede">{home.solutions.lede}</p>
          </Reveal>

          <ul className="hcards">
            {solutions.map((s, i) => (
              <li key={s.id}>
                <Reveal delay={i * 80}>
                  <SolutionCard s={s} {...home.solutions.cards[s.id]} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Connected workflow */}
      <section className="sec sec--band" aria-labelledby="h-flow">
        <div className="wrap sec-body">
          <Reveal className="hhead">
            <p className="hkick">{home.workflow.kicker}</p>
            <Letters as="h2" className="display" id="h-flow">
              {home.workflow.title}
            </Letters>
            <p className="lede">{home.workflow.lede}</p>
          </Reveal>
          <Reveal>
            <HomeWorkflow />
          </Reveal>
          <p className="note hnote">{home.workflow.note}</p>
        </div>
      </section>

      {/* 4. Enquiry */}
      <section className="hcta" aria-labelledby="h-cta">
        <div className="wrap hcta-row">
          <div>
            <Letters as="h2" className="display" id="h-cta">
              {home.cta.title}
            </Letters>
            <p>{home.cta.text}</p>
          </div>
          <div className="hcta-actions">
            <DemoLink className="btn btn--light">Book a Demo</DemoLink>
            <a
              className="btn btn--line"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
            <a className="hcta-mail" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}