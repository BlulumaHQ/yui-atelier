// "Behind the cake": the slide's one giant word sits between the photo and a cut-out of the cake,
// so the letters pass behind it. The word drifts against the cursor for depth (desktop only).
import { useEffect, useRef } from "react";
import gsap from "gsap";

const FIT = "absolute inset-0 h-full w-full object-cover object-[var(--px)_center] lg:object-[65%_center]";

export function DepthSlide({
  photo,
  cut,
  alt,
  word,
  wordClass,
  sub,
  phoneX,
  main = false,
}: {
  photo: string;
  cut: string;
  alt: string;
  word: string;
  wordClass: string; // position + size of the giant word
  phoneX: string; // which part of the photo phones show
  sub?: string;
  main?: boolean;
}) {
  const H = main ? "h1" : "h2";
  const drift = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = drift.current;
    const host = el?.closest("section");
    if (!el || !host || window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 1.1, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 1.1, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      x(((e.clientX - r.left) / r.width - 0.5) * -46);
      y(((e.clientY - r.top) / r.height - 0.5) * -22);
    };
    host.addEventListener("pointermove", move);
    return () => host.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ ["--px" as string]: phoneX }}>
      <img src={photo} alt={alt} className={FIT} fetchPriority={main ? "high" : "auto"} />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(64,32,36,.42)_0%,rgba(64,32,36,.08)_30%,rgba(64,32,36,0)_52%,rgba(52,26,30,.62)_100%)] lg:bg-[linear-gradient(180deg,rgba(64,32,36,.38)_0%,rgba(64,32,36,.04)_30%),linear-gradient(78deg,rgba(64,32,36,.62)_0%,rgba(64,32,36,.3)_34%,rgba(64,32,36,0)_62%)]"
      />
      <div ref={drift} className="absolute inset-0">
        <H
          data-hero-title
          className={`absolute m-0 whitespace-nowrap font-serif font-light leading-[0.8] tracking-[-0.035em] text-white ${wordClass}`}
        >
          {word}
          {sub && <span className="sr-only"> {sub}</span>}
        </H>
      </div>
      <img src={cut} alt="" aria-hidden className={`${FIT} pointer-events-none`} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(64,32,36,.62)_0%,rgba(64,32,36,.4)_45%,rgba(64,32,36,0)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-[linear-gradient(0deg,rgba(52,26,30,.9)_0%,rgba(52,26,30,.72)_48%,rgba(52,26,30,0)_100%)] [@media(min-width:1280px)_and_(min-aspect-ratio:3/2)]:hidden" />
    </div>
  );
}
