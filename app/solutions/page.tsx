// import type { Metadata } from "next";
// import SolutionCard from "@/components/SolutionCard";
// import Reveal from "@/components/Reveal";
// import { solutions } from "@/lib/site";
// import Letters from "@/components/Letters";

// export const metadata: Metadata = {
//   title: "Solutions",
//   description: "Four divisions for mines and heavy industry: drone intelligence, mining ERP, industrial IoT and AI vision safety.",
//   alternates: { canonical: "/solutions" },
// };

// export default function SolutionsPage() {
//   return (
//         <section id="solutions" className="sec sec--plain" aria-labelledby="solutions-title">
//           <div className="wrap sec-body">
//             <Reveal className="sec-title">
//               <p className="eyebrow">Solutions</p>
//               <Letters as="h1" className="display" id="solutions-title">
//                 Four divisions. One connected operation.
//               </Letters>
//               <p className="lede">
//                 We are an industrial technology partner for mines and heavy
//                 industries. We sell reliability, seamless workflows and
//                 effortless digitalisation, not standalone hardware.
//               </p>
//             </Reveal>

//             <ul className="hcards">
//               {solutions.map((s, i) => (
//                 <li key={s.id}>
//                   <Reveal delay={i * 80}>
//                     <SolutionCard s={s} />
//                   </Reveal>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </section>
//   );
// }
import type { Metadata } from "next";
import SolutionCard from "@/components/SolutionCard";
import VideoHead from "@/components/VideoHead";
import Reveal from "@/components/Reveal";
import { solutions } from "@/lib/site";
import Letters from "@/components/Letters";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Four divisions for mines and heavy industry: drone intelligence, mining ERP, industrial IoT and AI vision safety.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
        <section id="solutions" className="sec" aria-labelledby="solutions-title">
          <VideoHead src="">
          <p className="eyebrow">Solutions</p>
          <Letters as="h1" className="display" id="solutions-title">
            Four divisions. One connected operation.
          </Letters>
          <p className="lede">
            We are an industrial technology partner for mines and heavy
            industries. We sell reliability, seamless workflows and
            effortless digitalisation, not standalone hardware.
          </p>
          </VideoHead>

          <div className="wrap sec-body">
            <ul className="hcards">
              {solutions.map((s, i) => (
                <li key={s.id}>
                  <Reveal delay={i * 80}>
                    <SolutionCard s={s} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
  );
}