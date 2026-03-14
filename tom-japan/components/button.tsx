import Link from "next/link";
import { ReactNode } from "react";

type V = "orange"|"yellow"|"teal"|"outline"|"ghost";

export default function Button({ children, href, onClick, variant="orange", className="" }:
  { children:ReactNode; href?:string; onClick?:()=>void; variant?:V; className?:string }) {
  const base = "inline-flex items-center gap-2 px-6 py-3 rounded-full font-outfit font-semibold text-sm transition-all duration-200 cursor-pointer";
  const v: Record<V,string> = {
    orange:  "text-white hover:opacity-90 active:scale-95",
    yellow:  "text-navy hover:opacity-90 active:scale-95",
    teal:    "text-white hover:opacity-90 active:scale-95",
    outline: "border-2 bg-transparent hover:bg-white/10 active:scale-95",
    ghost:   "bg-transparent hover:bg-black/5 active:scale-95",
  };
  const style: Record<V,React.CSSProperties> = {
    orange:  { background:"#FF6B35" },
    yellow:  { background:"#FFD23F", color:"#1E293B" },
    teal:    { background:"#0D9488" },
    outline: { border:"2px solid currentColor" },
    ghost:   {},
  };
  const cls = `${base} ${v[variant]} ${className}`;
  if (href) return <Link href={href} className={cls} style={style[variant]}>{children}</Link>;
  return <button onClick={onClick} className={cls} style={style[variant]}>{children}</button>;
}
