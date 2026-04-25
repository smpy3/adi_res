"use client";

import { type DependencyList, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useReveal(selector: string, deps: DependencyList = []) {
  useEffect(() => {
    const elements = gsap.utils.toArray<HTMLElement>(selector);

    if (!elements.length) {
      return;
    }

    const ctx = gsap.context(() => {
      elements.forEach((element, index) => {
        gsap.fromTo(
          element,
          {
            y: 36,
            opacity: 0,
            filter: "blur(12px)",
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            delay: index * 0.05,
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
