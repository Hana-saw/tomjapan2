"use client";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type Work = {
  id:number; type:string; title:string; titleEn:string; year:string;
  description:string; impact:string; tags:string[]; color:string; emoji:string; status:string;
};

const statusStyle: Record<string,{bg:string;color:string}> = {
  "配布中":    {bg:"#DCFCE7",color:"#16A34A"},
  "施設導入済": {bg:"#DBEAFE",color:"#1D4ED8"},
  "開催済":    {bg:"#F3F4F6",color:"#6B7280"},
  "継続中":    {bg:"#FEF9C3",color:"#92400E"},
};

export default function WorksClient({ works }: { works: Work[] }) {
  const [tab, setTab] = useState<"all"|"product"|"event">("all");
  const filtered = tab === "all" ? works : works.filter(w => w.type === tab);

  return (
    <div>
      {/* Tab */}
      <div className="flex gap-2 mb-12 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 w-fit">
        {([["all","すべて","🗂️"],["product","プロダクト","🤏"],["event","イベント","🎪"]] as [string,string,string][]).map(([v,label,icon]) => (
          <button key={v} onClick={() => setTab(v as typeof tab)}
            className="px-5 py-2.5 rounded-xl text-sm font-outfit font-semibold transition-all"
            style={{
              background: tab === v ? "#FF6B35" : "transparent",
              color: tab === v ? "#fff" : "#94A3B8",
            }}>
            {icon} {label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
        {[
          {n:"3+",label:"プロダクト",color:"#FF6B35",emoji:"🤏"},
          {n:"100+",label:"累計配布数",color:"#0D9488",emoji:"📦"},
          {n:"3+",label:"イベント",color:"#8B5CF6",emoji:"🎪"},
          {n:"200+",label:"延べ参加者",color:"#FFD23F",emoji:"👥"},
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 text-center shadow-sm border border-slate-100">
            <div className="text-3xl mb-1">{s.emoji}</div>
            <div className="font-outfit font-bold text-2xl" style={{color:s.color}}>{s.n}</div>
            <div className="text-xs text-slate-500 font-zen mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Works grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((w, i) => (
          <ScrollReveal key={w.id} delay={i * 80}>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover h-full flex flex-col">
              {/* Top banner */}
              <div className="relative h-36 flex items-center justify-center" style={{background:`linear-gradient(135deg,${w.color}22,${w.color}44)`}}>
                <div className="text-7xl" style={{filter:"drop-shadow(0 4px 8px rgba(0,0,0,0.1))"}}>{w.emoji}</div>
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className="text-xs px-2.5 py-1 rounded-full font-outfit font-semibold"
                    style={{background: w.type==="product"?"#FFF0EB":"#F0FDF4", color: w.type==="product"?"#FF6B35":"#16A34A"}}>
                    {w.type === "product" ? "🤏 プロダクト" : "🎪 イベント"}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs px-2.5 py-1 rounded-full font-outfit"
                    style={{background: statusStyle[w.status]?.bg ?? "#F3F4F6", color: statusStyle[w.status]?.color ?? "#6B7280"}}>
                    {w.status}
                  </span>
                </div>
              </div>
              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-zen font-bold text-slate-800 text-lg leading-tight">{w.title}</h3>
                  <span className="text-xs text-slate-400 font-outfit whitespace-nowrap">{w.year}</span>
                </div>
                <p className="text-sm text-slate-500 font-zen leading-relaxed mb-4 flex-1">{w.description}</p>
                {/* Impact */}
                <div className="flex items-center gap-2 mb-4 bg-slate-50 rounded-xl px-4 py-2.5">
                  <span className="text-base">📊</span>
                  <span className="text-sm font-outfit font-semibold" style={{color:w.color}}>{w.impact}</span>
                </div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {w.tags.map(t => (
                    <span key={t} className="text-xs px-2.5 py-1 rounded-full font-outfit" style={{background:w.color+"18",color:w.color}}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
