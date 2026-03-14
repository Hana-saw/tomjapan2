"use client";
import { useEffect, useRef, ReactNode } from "react";

export default function ScrollReveal({ children, className="", delay=0 }: { children:ReactNode; className?:string; delay?:number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add("visible"), delay); ob.unobserve(el); }
    }, { threshold: 0.12 });
    ob.observe(el);
    return () => ob.disconnect();
  }, [delay]);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
