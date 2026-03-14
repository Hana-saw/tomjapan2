import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import TreeClient from "./TreeClient";
import treeData from "@/data/tree.json";

export const metadata: Metadata = { title: "困りごとのなる木", description: "あなたの困りごとを木に吊るして、みんなで解決しよう。" };

export default function TreePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"linear-gradient(160deg,#134E4A 0%,#0D9488 40%,#1E293B 100%)"}}>
        <div className="absolute top-10 left-10 w-40 h-40 rounded-full opacity-20" style={{background:"#FFD23F",filter:"blur(40px)"}} />
        <div className="absolute bottom-0 right-20 w-56 h-56 rounded-full opacity-10" style={{background:"#FF6B35",filter:"blur(50px)"}} />
        {/* Floating leaves */}
        {["top-16 right-24","top-32 right-48","top-20 right-72"].map((pos,i) => (
          <div key={i} className="absolute text-3xl opacity-20" style={{
            top: pos.split(" ")[0].replace("top-","") + "px" , right: pos.split(" ")[1].replace("right-","") + "px",
            animation:`float ${4+i}s ease-in-out infinite`,animationDelay:`${i*0.7}s`
          }}>🍃</div>
        ))}
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FFD23F"}}>困りごとのなる木</p>
          <h1 className="text-white font-outfit font-bold mb-5 flex items-center gap-4 flex-wrap" style={{fontSize:"clamp(2rem,5vw,4.5rem)",lineHeight:1.1}}>
            <span>🌳</span> 困りごとのなる木
          </h1>
          <p className="text-teal-100 text-lg max-w-xl font-zen leading-relaxed mb-6">
            あなたの「困りごと」を木に吊るしてください。<br/>
            みんなの声が集まるほど、解決に近づいていきます。
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2">
              <span className="w-3 h-3 rounded-full bg-green-400"></span>
              <span className="text-white text-xs font-outfit">解決済み</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2">
              <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
              <span className="text-white text-xs font-outfit">対応中</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-4 py-2">
              <span className="w-3 h-3 rounded-full bg-slate-400"></span>
              <span className="text-white text-xs font-outfit">検討中</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main interactive section */}
      <section className="py-16 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <TreeClient categories={treeData.categories} />
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-5" style={{background:"#F5F0E8"}}>
        <div className="max-w-5xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-outfit font-bold text-3xl mb-2" style={{color:"#1E293B"}}>困りごとのなる木、使い方</h2>
              <p className="text-slate-500 font-zen">あなたの声が、解決の第一歩になります</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {step:"01",icon:"🗣️",title:"困りごとを投稿する",desc:"「こんなことで困っている」という声を投稿してください。小さなことでも大歓迎です！",color:"#FF6B35"},
              {step:"02",icon:"👍",title:"共感したらいいね！",desc:"「わかる！」と思ったら👍を押してください。共感が多いほど、優先的に対応します。",color:"#0D9488"},
              {step:"03",icon:"🤏",title:"解決策を一緒に作る",desc:"エンジニアと当事者が話し合い、3Dプリンターなどで解決策を作っていきます。",color:"#8B5CF6"},
            ].map((s,i) => (
              <ScrollReveal key={i} delay={i*100}>
                <div className="bg-white rounded-3xl p-7 text-center shadow-sm border border-slate-100">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-outfit font-bold mx-auto mb-4" style={{background:s.color}}>{s.step}</div>
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <h3 className="font-zen font-bold text-slate-800 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 font-zen leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
