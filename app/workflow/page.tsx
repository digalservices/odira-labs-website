// import type { Metadata } from "next";
// import Reveal from "@/components/Reveal";
// import Flow from "@/components/Flow";
// import Letters from "@/components/Letters";

// export const metadata: Metadata = {
//   title: "Connected workflow",
//   description: "How aerial, operational, machine and visual data become alerts, tasks and closed jobs.",
//   alternates: { canonical: "/workflow" },
// };

// export default function WorkflowPage() {
//   return (
//         <section id="workflow" className="sec sec--plain sec--band" aria-labelledby="workflow-title">
//           <div className="wrap sec-body">
//             <Reveal className="sec-title">
//               <p className="eyebrow">Connected workflow</p>
//               <Letters as="h1" className="display" id="workflow-title">
//                 Every signal ends in an action someone owns.
//               </Letters>
//               <p className="lede">
//                 The four divisions are not separate products. They feed one
//                 record, so a reading in the field becomes a task, and the task
//                 becomes a status management can see.
//               </p>
//             </Reveal>

//             <Reveal>
//               <Flow />
//             </Reveal>
//           </div>
//         </section>
//   );
// }
import type { Metadata } from "next";
import VideoHead from "@/components/VideoHead";
import Reveal from "@/components/Reveal";
import Flow from "@/components/Flow";
import Letters from "@/components/Letters";

export const metadata: Metadata = {
  title: "Connected workflow",
  description: "How aerial, operational, machine and visual data become alerts, tasks and closed jobs.",
  alternates: { canonical: "/workflow" },
};

export default function WorkflowPage() {
  return (
        <section id="workflow" className="sec sec--band" aria-labelledby="workflow-title">
          <VideoHead src="">
          <p className="eyebrow">Connected workflow</p>
          <Letters as="h1" className="display" id="workflow-title">
            Every signal ends in an action someone owns.
          </Letters>
          <p className="lede">
            The four divisions are not separate products. They feed one
            record, so a reading in the field becomes a task, and the task
            becomes a status management can see.
          </p>
          </VideoHead>

          <div className="wrap sec-body">
            <Reveal>
              <Flow />
            </Reveal>
          </div>
        </section>
  );
}