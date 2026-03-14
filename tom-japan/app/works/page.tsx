import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import WorksClient from "./WorksClient";
import worksData from "@/data/works.json";

export const metadata: Metadata = { title: "Works", description: "TOM Japanの活動実績 — プロダクトとイベント。" };

export default function WorksPage() {
  return (
    <>
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"linear-gradient(135deg,#FF6B35 0%,#1E293B 55%)"}}>
        <div className="absolute top-10 right-10 w-56 h-56 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(40px)"}} />
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FFD23F"}}>WORKS</p>
          <h1 className="text-white font-outfit font-bold mb-5" style={{fontSize:"clamp(2.5rem,6vw,5rem)",lineHeight:1.1}}>活動実績</h1>
          <p className="text-slate-300 text-lg max-w-xl font-zen leading-relaxed">
            当事者の声から生まれたプロダクトと、<br/>つながりを生むイベントの記録。
          </p>
        </div>
      </section>
      <section className="py-20 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <WorksClient works={worksData} />
        </div>
      </section>
    </>
  );
}
