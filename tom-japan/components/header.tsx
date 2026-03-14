"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const nav = [
  { label: "TOP",          href: "/" },
  { label: "About us",     href: "/about" },
  { label: "Our Story",    href: "/story" },
  { label: "Member",       href: "/member" },
  { label: "News",         href: "/news" },
  { label: "Works",        href: "/works" },
  { label: "困りごとのなる木", href: "/tree", accent: true },
];

export default function Header() {
  const pathname  = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur shadow-sm py-3" : "bg-transparent py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-orange-DEFAULT flex items-center justify-center text-white font-outfit font-bold text-sm leading-none" style={{background:"#FF6B35"}}>T</span>
            <div>
              <div className="font-outfit font-bold text-lg leading-none text-navy-DEFAULT" style={{color:"#1E293B"}}>TOM Japan</div>
              <div className="text-[10px] text-gray-400 font-outfit tracking-widest">Together, Our Mission</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {nav.map(item => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              if (item.accent) return (
                <Link key={item.href} href={item.href}
                  className="ml-2 px-4 py-2 rounded-full text-sm font-zen font-medium transition-all"
                  style={{background: active ? "#0D9488" : "#FFD23F", color: active ? "#fff" : "#1E293B"}}>
                  🌳 {item.label}
                </Link>
              );
              return (
                <Link key={item.href} href={item.href}
                  className={`text-sm font-outfit font-medium transition-colors relative after:absolute after:bottom-[-3px] after:left-0 after:h-[2px] after:rounded after:bg-orange-DEFAULT after:transition-all ${
                    active ? "text-orange-DEFAULT after:w-full" : "text-slate-600 hover:text-orange-DEFAULT after:w-0 hover:after:w-full"
                  }`} style={active ? {color:"#FF6B35"} : {}}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 flex flex-col gap-1.5" aria-label="メニュー">
            <span className={`block w-6 h-0.5 bg-navy-DEFAULT transition-all duration-300 origin-center ${open ? "rotate-45 translate-y-2" : ""}`} style={{background:"#1E293B"}} />
            <span className={`block w-6 h-0.5 bg-navy-DEFAULT transition-all ${open ? "opacity-0 scale-x-0" : ""}`} style={{background:"#1E293B"}} />
            <span className={`block w-6 h-0.5 bg-navy-DEFAULT transition-all duration-300 origin-center ${open ? "-rotate-45 -translate-y-2" : ""}`} style={{background:"#1E293B"}} />
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div className={`fixed inset-0 z-40 bg-white flex flex-col items-center justify-center transition-all duration-400 lg:hidden ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <nav className="flex flex-col items-center gap-7">
          {nav.map((item, i) => (
            <Link key={item.href} href={item.href}
              className="text-2xl font-zen font-medium transition-colors"
              style={{
                color: item.accent ? "#0D9488" : "#1E293B",
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(12px)",
                transition: `opacity 0.35s ease ${i*55}ms, transform 0.35s ease ${i*55}ms`,
              }}>
              {item.accent ? "🌳 " : ""}{item.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
