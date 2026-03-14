import Link from "next/link";

const links = [
  { label: "TOP",          href: "/" },
  { label: "About us",     href: "/about" },
  { label: "Our Story",    href: "/story" },
  { label: "Member",       href: "/member" },
  { label: "News",         href: "/news" },
  { label: "Works",        href: "/works" },
  { label: "困りごとのなる木", href: "/tree" },
];

export default function Footer() {
  return (
    <footer style={{background:"#1E293B"}} className="text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center font-outfit font-bold text-sm" style={{background:"#FF6B35"}}>T</span>
              <div>
                <div className="font-outfit font-bold text-lg leading-none">TOM Japan</div>
                <div className="text-[10px] text-slate-400 font-outfit tracking-widest">Together, Our Mission</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-zen">
              支援技術と3Dプリンターを活用し、<br/>当事者とともに「困りごと」を解決する。
            </p>
          </div>
          <div>
            <h3 className="text-xs tracking-widest text-slate-500 uppercase mb-5 font-outfit">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              {links.map(l => (
                <Link key={l.href} href={l.href} className="text-sm text-slate-400 hover:text-white transition-colors font-zen">{l.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs tracking-widest text-slate-500 uppercase mb-5 font-outfit">Contact</h3>
            <p className="text-sm text-slate-400 mb-2 font-zen">お問い合わせ・活動への参加</p>
            <a href="mailto:info@tomjapan.org" className="text-orange-400 hover:text-orange-300 font-outfit text-sm" style={{color:"#FF6B35"}}>info@tomjapan.org</a>
            <div className="flex gap-4 mt-4">
              {["Twitter","Instagram","Facebook"].map(s => (
                <a key={s} href="#" className="text-xs text-slate-500 hover:text-white transition-colors font-outfit">{s}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-600 font-outfit">© {new Date().getFullYear()} TOM Japan. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#" className="text-xs text-slate-600 hover:text-slate-400 font-outfit">プライバシーポリシー</Link>
            <Link href="#" className="text-xs text-slate-600 hover:text-slate-400 font-outfit">お問い合わせ</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
