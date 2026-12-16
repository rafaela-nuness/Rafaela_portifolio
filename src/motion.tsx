import { createContext, useContext, useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export const ease = [0.76, 0, 0.24, 1] as const;
export type Shot = { slug: string; visual: string; rect: DOMRect };
export const OpenProject = createContext<(e: MouseEvent<HTMLElement>, slug: string, visual: string) => void>(() => {});
export const useOpenProject = () => useContext(OpenProject);

/* Rolagem, ponteiro e revelação dos títulos: um único ponto, sem re-renderizar as páginas. */
export function Atmosphere({ path }: { path: string }) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [tag, setTag] = useState("");
  useEffect(() => {
    if (reduce || !matchMedia("(pointer: fine)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", String(e.clientX / innerWidth - .5));
        root.style.setProperty("--my", String(e.clientY / innerHeight - .5));
        root.style.setProperty("--px", `${e.clientX}px`);
        root.style.setProperty("--py", `${e.clientY}px`);
      });
      setTag((e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "");
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, [reduce]);
  useEffect(() => {
    setTag("");
    if (reduce) return;
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .15 });
    const scan = () => document.querySelectorAll("main h2").forEach(h => {
      const box = h.parentElement!;
      if (seen.has(box)) return;
      seen.add(box); box.classList.add("reveal"); io.observe(box);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [path, reduce]);
  return <><motion.i className="progress" style={{ scaleX: bar }} aria-hidden="true"/><span className={`cursor-tag ${tag ? "on" : ""}`} aria-hidden="true">{tag}</span></>;
}
