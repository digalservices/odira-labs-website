// "use client";

// import { useEffect, useRef, useState } from "react";

// type Props = {
//   /** Path of the GIF or video inside the public folder, for example /videos/home.gif */
//   src: string;
//   /** Optional still image. Shown before a video starts, and in place of a GIF for visitors who asked for less motion */
//   poster?: string;
//   /** Full-screen height (used for the top of the website) */
//   tall?: boolean;
//   children: React.ReactNode;
// };

// /**
//  * The "head part" of every section: a moving background with text on top.
//  * - A file name ending in .gif (or .webp, .png, .jpg) is shown as a picture.
//  * - Any other file name (.mp4, .webm) is played as a video.
//  * - The file loads only when the section comes near the screen.
//  * - A video pauses when the section goes off screen.
//  * - If the file is missing, a dark blue backdrop is shown instead.
//  */
// const isPicture = (file: string) => /\.(gif|webp|apng|png|jpe?g|avif)$/i.test(file.split("?")[0]);

// export default function VideoHead({ src, poster, tall, children }: Props) {
//   const wrap = useRef<HTMLElement>(null);
//   const video = useRef<HTMLVideoElement>(null);
//   const [load, setLoad] = useState(false);
//   const [ready, setReady] = useState(false);
//   const [failed, setFailed] = useState(false);
//   const [reduce, setReduce] = useState(false);

//   useEffect(() => {
//     const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
//     setReduce(mq.matches);
//     const onChange = () => setReduce(mq.matches);
//     mq.addEventListener("change", onChange);
//     return () => mq.removeEventListener("change", onChange);
//   }, []);

//   useEffect(() => {
//     const el = wrap.current;
//     if (!el) return;
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) setLoad(true);
//         const v = video.current;
//         if (!v) return;
//         if (entry.isIntersecting && !reduce) v.play().catch(() => {});
//         else v.pause();
//       },
//       { rootMargin: "300px 0px" }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, [reduce]);

//   return (
//     <header ref={wrap} className={`vhead${tall ? " vhead--tall" : ""}`}>
//       <div className="vhead-bg" aria-hidden="true">
//         <div className="vhead-fallback" />
//         {load && !failed && src && isPicture(src) ? (
//           // A plain img tag keeps the GIF moving. The Next.js Image tool is not needed here.
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             className={ready ? "is-ready" : ""}
//             src={reduce && poster ? poster : src}
//             alt=""
//             decoding="async"
//             onLoad={() => setReady(true)}
//             onError={() => setFailed(true)}
//           />
//         ) : null}
//         {load && !failed && src && !isPicture(src) ? (
//           <video
//             ref={video}
//             className={ready ? "is-ready" : ""}
//             src={src}
//             poster={poster}
//             muted
//             loop
//             playsInline
//             autoPlay={!reduce}
//             preload="metadata"
//             onLoadedData={() => setReady(true)}
//             onError={() => setFailed(true)}
//           />
//         ) : null}
//         <div className="vhead-shade" />
//       </div>

//       <div className="wrap vhead-inner">{children}</div>

//       {process.env.NODE_ENV === "development" && failed ? (
//         <p className="vhead-hint">Add file: public{src}</p>
//       ) : null}
//     </header>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** Path of the GIF or video inside the public folder, for example /videos/home.gif */
  src: string;
  /** Optional still image. Shown before a video starts, and in place of a GIF for visitors who asked for less motion */
  poster?: string;
  /** Full-screen height (used for the top of the website) */
  tall?: boolean;
  children: React.ReactNode;
};

/**
 * The "head part" of every section: a moving background with text on top.
 * - A file name ending in .gif (or .webp, .png, .jpg) is shown as a picture.
 * - Any other file name (.mp4, .webm) is played as a video.
 * - The file loads only when the section comes near the screen.
 * - A video pauses when the section goes off screen.
 * - If the file is missing, a dark blue backdrop is shown instead.
 */
const isPicture = (file: string) => /\.(gif|webp|apng|png|jpe?g|avif)$/i.test(file.split("?")[0]);

export default function VideoHead({ src, poster, tall, children }: Props) {
  const wrap = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLoad(true);
        const v = video.current;
        if (!v) return;
        if (entry.isIntersecting && !reduce) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <header ref={wrap} className={`vhead${tall ? " vhead--tall" : ""}`}>
      <div className="vhead-bg" aria-hidden="true">
        <div className="vhead-fallback" />
        {load && !failed && src && isPicture(src) ? (
          // A plain img tag keeps the GIF moving. The Next.js Image tool is not needed here.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={ready ? "is-ready" : ""}
            src={reduce && poster ? poster : src}
            alt=""
            decoding="async"
            onLoad={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        ) : null}
        {load && !failed && src && !isPicture(src) ? (
          <video
            ref={video}
            className={ready ? "is-ready" : ""}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            onLoadedData={() => setReady(true)}
            onError={() => setFailed(true)}
          />
        ) : null}
        <div className="vhead-shade" />
      </div>

      <div className="wrap vhead-inner">{children}</div>
    </header>
  );
}