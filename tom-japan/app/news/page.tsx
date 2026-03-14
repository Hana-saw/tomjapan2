import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import newsData from "@/data/news.json";

export const metadata: Metadata = { title: "News", description: "TOM Japanの最新ニュース・活動報告。" };

const catColor: Record<string,{bg:string;color:string}> = {
  "お知らせ":  {bg:"#FFF0EB",color:"#FF6B35"},
  "活動報告":  {bg:"#CCFAF6",color:"#0D9488"},
  "イベント":  {bg:"#FEF9C3",color:"#92400E"},
  "募集":      {bg:"#F3F0FF",color:"#8B5CF6"},
};

export default function NewsPage() {
  const categories = Array.from(new Set(newsData.map(n => n.category)));
  const featured = newsData.filter(n => n.featured);
  const rest = newsData.filter(n => !n.featured);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"linear-gradient(135deg,#0D9488 0%,#1E293B 60%)"}}>
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(60px)"}} />
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FFD23F"}}>NEWS</p>
          <h1 className="text-white font-outfit font-bold mb-5" style={{fontSize:"clamp(2.5rem,6vw,5rem)",lineHeight:1.1}}>最新ニュース</h1>
          <p className="text-slate-300 text-lg font-zen">TOM Japanの活動報告・お知らせ・イベント情報。</p>
        </div>
      </section>

      <section className="py-20 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">

          {/* Category chips */}
          <div className="flex flex-wrap gap-2 mb-12">
            <span className="text-xs px-3 py-1.5 rounded-full font-outfit font-semibold bg-navy text-white" style={{background:"#1E293B"}}>すべて</span>
            {categories.map(c => {
              const s = catColor[c] ?? {bg:"#F3F4F6",color:"#6B7280"};
              return <span key={c} className="text-xs px-3 py-1.5 rounded-full font-outfit font-medium cursor-pointer" style={{background:s.bg,color:s.color}}>{c}</span>;
            })}
          </div>

          {/* Featured */}
          {featured.length > 0 && (
            <div className="mb-14">
              <p className="text-xs font-outfit tracking-widest text-slate-400 mb-5">FEATURED</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((n,i) => {
                  const s = catColor[n.category] ?? {bg:"#F3F4F6",color:"#6B7280"};
                  return (
                    <ScrollReveal key={n.id} delay={i*100}>
                      <Link href={`/news/${n.slug}`} className="block group">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover">
                          {/* Banner */}
                          <div className="h-32 flex items-center justify-center text-6xl relative" style={{background:`linear-gradient(135deg,${s.color}18,${s.color}08)`}}>
                            {n.emoji}
                            <div className="absolute top-4 right-4">
                              <span className="text-xs px-3 py-1 rounded-full font-outfit font-semibold" style={{background:s.bg,color:s.color}}>{n.category}</span>
                            </div>
                          </div>
                          <div className="p-6">
                            <time className="text-xs text-slate-400 font-outfit mb-2 block">{n.date}</time>
                            <h2 className="font-zen font-bold text-slate-800 text-lg leading-snug mb-3 group-hover:text-orange-500 transition-colors" style={{"--tw-text-opacity":"1"} as React.CSSProperties}>{n.title}</h2>
                            <p className="text-sm text-slate-500 font-zen leading-relaxed">{n.excerpt}</p>
                          </div>
                        </div>
                      </Link>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          )}

          {/* Rest */}
          <div>
            <p className="text-xs font-outfit tracking-widest text-slate-400 mb-5">ALL NEWS</p>
            <div className="space-y-4">
              {rest.map((n, i) => {
                const s = catColor[n.category] ?? {bg:"#F3F4F6",color:"#6B7280"};
                return (
                  <ScrollReveal key={n.id} delay={i*60}>
                    <Link href={`/news/${n.slug}`} className="block group">
                      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:border-orange-200 transition-all flex items-start gap-4">
                        <div className="text-3xl w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:s.bg}}>{n.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1 flex-wrap">
                            <span className="text-xs px-2 py-0.5 rounded-full font-outfit font-semibold" style={{background:s.bg,color:s.color}}>{n.category}</span>
                            <time className="text-xs text-slate-400 font-outfit">{n.date}</time>
                          </div>
                          <h3 className="font-zen font-medium text-slate-800 text-sm leading-snug group-hover:text-orange-500 transition-colors">{n.title}</h3>
                          <p className="text-xs text-slate-400 font-zen mt-1 leading-relaxed line-clamp-2">{n.excerpt}</p>
                        </div>
                        <span className="text-slate-300 text-lg flex-shrink-0 group-hover:text-orange-400 transition-colors">→</span>
                      </div>
                    </Link>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
