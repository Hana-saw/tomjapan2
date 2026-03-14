import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "About us", description: "TOM Japanとは — 支援技術と3Dプリンターで当事者とともに困りごとを解決する団体です。" };

const mvv = [
  {
    key: "Mission",
    ja: "ミッション",
    icon: "🎯",
    color: "#FF6B35",
    bg: "#FFF0EB",
    text: "支援技術と3Dプリンターの力で、「困りごと」を抱えるすべての人が自分らしく生きられる社会をつくる。",
    note: "※ここにミッションの詳細テキストを入力できます"
  },
  {
    key: "Vision",
    ja: "ビジョン",
    icon: "🔭",
    color: "#0D9488",
    bg: "#CCFAF6",
    text: "「困りごとが、当たり前に解決される世の中」へ——当事者が主役のものづくりを、日本中に広げる。",
    note: "※ここにビジョンの詳細テキストを入力できます"
  },
  {
    key: "Value",
    ja: "バリュー",
    icon: "💎",
    color: "#8B5CF6",
    bg: "#F3F0FF",
    text: "①当事者参画　②スピード感　③オープンな共創　④失敗を恐れない実験精神",
    note: "※ここにバリューの詳細テキストを入力できます"
  }
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"#1E293B"}}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-10" style={{background:"#FF6B35",filter:"blur(60px)"}} />
          <div className="absolute bottom-0 left-20 w-48 h-48 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(40px)"}} />
        </div>
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FF6B35"}}>ABOUT US</p>
          <h1 className="text-white font-outfit font-bold mb-6" style={{fontSize:"clamp(2.5rem,6vw,5rem)",lineHeight:1.1}}>
            私たちについて
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl font-zen leading-relaxed">
            TOM Japanは、支援技術（Assistive Technology）と3Dプリンターを活用し、<br className="hidden md:block"/>
            <strong className="text-white">当事者とともに</strong>「困りごと」を解決する市民団体です。
          </p>
        </div>
      </section>

      {/* 支援技術とは */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-outfit font-semibold mb-4" style={{background:"#FFF0EB",color:"#FF6B35"}}>
                  Assistive Technology
                </span>
                <h2 className="font-outfit font-bold text-4xl mb-6" style={{color:"#1E293B",lineHeight:1.2}}>
                  支援技術（AT）とは？
                </h2>
                <div className="space-y-4 text-slate-600 font-zen leading-relaxed">
                  <p>
                    <strong className="text-slate-800">支援技術（Assistive Technology / AT）</strong>とは、障害のある方や高齢者が日常生活・社会参加をより自立して行えるよう支援するための機器・ソフトウェア・サービスの総称です。
                  </p>
                  <p>
                    車椅子や補聴器といった身近なものから、視線で操作するコンピューター、声で動かすスマートホームデバイスまで、幅広いものが含まれます。
                  </p>
                  <p>
                    TOM Japanでは特に「<strong className="text-slate-800">日常の小さな困りごと</strong>」に注目。市販品では対応できないニーズを、<strong className="text-orange-600">3Dプリンターを使った当事者参画型の開発</strong>で解決しています。
                  </p>
                </div>
              </div>
              {/* AT illustration */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  {icon:"🦾",label:"補助器具・義肢",desc:"3Dプリンターで個人に合わせた補助具を製作"},
                  {icon:"👁️",label:"視線入力デバイス",desc:"目の動きだけでPCやスマホを操作"},
                  {icon:"🗣️",label:"AAC（コミュニケーションエイド）",desc:"声が出にくい方のコミュニケーションを支援"},
                  {icon:"🏠",label:"スマートホーム",desc:"音声・スイッチで生活環境をコントロール"},
                ].map((item,i) => (
                  <div key={i} className="rounded-2xl p-5 border-2 border-slate-100 bg-white card-hover">
                    <div className="text-3xl mb-3">{item.icon}</div>
                    <div className="font-zen font-medium text-sm text-slate-800 mb-1">{item.label}</div>
                    <div className="text-xs text-slate-500 font-zen">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3Dプリンター × 当事者参画 */}
      <section className="py-24 px-5" style={{background:"#F5F0E8"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Process */}
              <div>
                <div className="flex flex-col gap-5">
                  {[
                    {step:"01",title:"困りごとを聞く",desc:"当事者から「こんなことで困っている」という声を丁寧に集めます。オンライン相談・イベントで受け付けています。",color:"#FF6B35"},
                    {step:"02",title:"一緒に考える",desc:"エンジニア・デザイナー・当事者が同じテーブルに座り、どんな道具があれば解決できるかを話し合います。",color:"#0D9488"},
                    {step:"03",title:"すぐ作る・すぐ試す",desc:"3Dプリンターで試作品を制作。翌日には手に取れるスピード感で、フィードバックを繰り返しながら改良します。",color:"#8B5CF6"},
                    {step:"04",title:"届けて・広げる",desc:"完成した補助具は無償または実費のみで提供。設計データはオープンソースで公開し、全国で作れるようにします。",color:"#FFD23F"},
                  ].map((s,i) => (
                    <div key={i} className="flex gap-5 items-start">
                      <div className="w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center font-outfit font-bold text-white text-sm" style={{background:s.color}}>{s.step}</div>
                      <div>
                        <div className="font-zen font-medium text-slate-800 mb-1">{s.title}</div>
                        <div className="text-sm text-slate-500 font-zen leading-relaxed">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-outfit font-semibold mb-4" style={{background:"#1E293B",color:"#FFD23F"}}>
                  3D Printing × Co-design
                </span>
                <h2 className="font-outfit font-bold text-4xl mb-6" style={{color:"#1E293B",lineHeight:1.2}}>
                  3Dプリンターで、<br/>「ほしい」を<br/>すぐ形に。
                </h2>
                <p className="text-slate-600 font-zen leading-relaxed mb-6">
                  TOM Japanの最大の特徴は、<strong className="text-slate-800">当事者が開発の主役</strong>であること。困りごとを持つ人が「こんな形がいい」「ここが使いにくい」と言いながら、エンジニアと一緒に試作を繰り返します。
                </p>
                <p className="text-slate-600 font-zen leading-relaxed">
                  3Dプリンターの特性を活かし、個人の体の形や使い方に合わせたオーダーメイドの補助具を、市販品の数十分の一のコストで製作できます。
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* MVV セクション */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#FF6B35"}}>MISSION · VISION · VALUE</p>
              <h2 className="font-outfit font-bold text-4xl" style={{color:"#1E293B"}}>私たちが目指すもの</h2>
              <p className="text-slate-400 text-sm mt-2 font-zen">※ 各カードのテキストは後から編集できます</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mvv.map((item, i) => (
              <ScrollReveal key={item.key} delay={i * 120}>
                <div className="rounded-3xl p-8 h-full border-2 relative overflow-hidden" style={{background:item.bg, borderColor:item.color+"33"}}>
                  {/* Edit hint */}
                  <div className="absolute top-3 right-3">
                    <span className="text-xs px-2 py-0.5 rounded-full font-outfit" style={{background:item.color+"22",color:item.color}}>編集可</span>
                  </div>
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="font-outfit font-bold text-xs tracking-widest mb-1" style={{color:item.color}}>{item.key}</div>
                  <h3 className="font-zen font-bold text-xl mb-4" style={{color:"#1E293B"}}>{item.ja}</h3>
                  <p className="text-slate-700 font-zen text-sm leading-relaxed mb-4">{item.text}</p>
                  <p className="text-xs font-outfit border-t pt-3" style={{color:item.color+"99",borderColor:item.color+"22"}}>{item.note}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-5 text-center" style={{background:"#1E293B"}}>
        <ScrollReveal>
          <p className="text-slate-400 text-sm font-outfit tracking-widest mb-3">JOIN US</p>
          <h2 className="text-white font-outfit font-bold text-4xl mb-5">一緒に、変えていきませんか？</h2>
          <p className="text-slate-400 font-zen mb-8 max-w-md mx-auto">エンジニア・デザイナー・福祉職・学生、すべてのバックグラウンドを歓迎します。</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/member" variant="orange">メンバーを見る →</Button>
            <Button href="/tree" variant="yellow">困りごとを見る 🌳</Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
