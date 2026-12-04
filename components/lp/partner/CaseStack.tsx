"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, reducedMotion, useLazyGSAP } from "@/lib/gsap";

/* Partner pages: the second case slides up over the first, like the home deck.
 * The first case sticks once its bottom reaches the bottom of the screen (a card taller
 * than the screen is read in full first), then shrinks and dims while the second covers it. */

export default function CaseStack({ first, second }: { first: ReactNode; second: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const el = back.current;
    if (!el) return;
    const fit = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  useLazyGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.to(".cs-back-inner", {
        scale: 0.94,
        opacity: 0.55,
        ease: "none",
        transformOrigin: "50% 100%",
        scrollTrigger: { trigger: ".cs-front", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <div ref={back} className="sticky" style={{ top }}>
        <div className="cs-back-inner">{first}</div>
      </div>
      <div className="cs-front relative z-10">{second}</div>
    </div>
  );
}
