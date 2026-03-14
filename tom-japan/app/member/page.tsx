import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import MemberList from "./MemberList";
import membersData from "@/data/members.json";

export const metadata: Metadata = { title: "Member", description: "TOM Japanのメンバーを紹介します。" };

export default function MemberPage() {
  return (
    <>
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"linear-gradient(135deg,#8B5CF6 0%,#1E293B 60%)"}}>
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(50px)"}} />
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FFD23F"}}>MEMBER</p>
          <h1 className="text-white font-outfit font-bold mb-5" style={{fontSize:"clamp(2.5rem,6vw,5rem)",lineHeight:1.1}}>メンバー紹介</h1>
          <p className="text-slate-300 text-lg max-w-xl font-zen leading-relaxed">
            多様なバックグラウンドを持つメンバーが、<br/>「ともに」活動しています。
          </p>
        </div>
      </section>
      <section className="py-20 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <MemberList members={membersData} />
        </div>
      </section>
      <section className="py-20 px-5 text-center" style={{background:"#F5F0E8"}}>
        <ScrollReveal>
          <div className="max-w-xl mx-auto">
            <div className="text-5xl mb-5">🙋</div>
            <h2 className="font-outfit font-bold text-3xl mb-4" style={{color:"#1E293B"}}>あなたも一緒に活動しませんか？</h2>
            <p className="text-slate-500 font-zen mb-7 leading-relaxed">エンジニア・デザイナー・福祉職・学生——バックグラウンドを問わず歓迎します。</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button href="mailto:info@tomjapan.org" variant="orange">参加を問い合わせる →</Button>
              <Button href="/works" variant="ghost" className="text-slate-600">活動内容を見る</Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
