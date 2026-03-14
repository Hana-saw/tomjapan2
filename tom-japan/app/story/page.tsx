import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import membersData from "@/data/members.json";

export const metadata: Metadata = { title: "Our Story", description: "代表の立ち上げ経緯と、TOM Japanのあゆみ。" };

const timeline = [
  { date:"2023年9月", title:"TOM Japan 始動", body:"なな（代表）が「支援技術をもっと身近に」という思いから活動をスタート。まず自分の周りで3Dプリンターを使った補助具づくりを始める。", color:"#FF6B35", emoji:"🌱" },
  { date:"2023年11月", title:"初めての試作品完成", body:"ジップロックオープナーの初号機が完成。当事者の方に使っていただき、「毎日使っている」という声をいただく。改良を重ねて3バージョン目へ。", color:"#0D9488", emoji:"🤏" },
  { date:"2024年2月", title:"メンバー4名に", body:"だいじろう・あずね・はなが加わり、チームとして本格始動。各自の専門性を活かした役割分担が生まれる。", color:"#8B5CF6", emoji:"👥" },
  { date:"2024年5月", title:"初の公開ワークショップ開催", body:"「困りごとワークショップ vol.1」を開催。当事者・支援者・エンジニア28名が参加し、1日で5つの試作品が誕生。大きな反響を呼ぶ。", color:"#FFD23F", emoji:"🛠️" },
  { date:"2024年9月", title:"支援技術体験フェア開催", body:"初の大型イベント「支援技術体験フェア」に150名以上が来場。20種以上のATデバイスを体験していただき、支援技術への関心が高まった。", color:"#FF6B35", emoji:"🎪" },
  { date:"2025年3月", title:"配布数100件突破", body:"各種補助具の累計配布数が100件を超える。「もう手放せない」「生活が変わった」という声が届き続けている。", color:"#0D9488", emoji:"🎉" },
  { date:"2025年度中（予定）", title:"NPO法人化", body:"活動規模の拡大と継続性を担保するため、NPO法人格の取得を目指して申請準備中。より多くの方々への支援体制を整える。", color:"#8B5CF6", emoji:"🏛️", upcoming:true },
];

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden" style={{background:"linear-gradient(135deg,#0D9488 0%,#1E293B 60%)"}}>
        <div className="absolute top-8 right-8 w-48 h-48 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(40px)"}} />
        <div className="max-w-7xl mx-auto px-5 relative">
          <p className="text-sm font-outfit tracking-widest mb-3" style={{color:"#FFD23F"}}>OUR STORY</p>
          <h1 className="text-white font-outfit font-bold mb-6" style={{fontSize:"clamp(2.5rem,6vw,5rem)",lineHeight:1.1}}>私たちのあゆみ</h1>
          <p className="text-slate-300 text-lg max-w-xl font-zen leading-relaxed">
            「困りごとを抱えた人が、社会の主役になれる」——<br/>
            そんな世界を信じて、一歩ずつ進んできた物語。
          </p>
        </div>
      </section>

      {/* 代表の言葉 */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
              {/* 代表写真プレースホルダー */}
              <div className="lg:col-span-2">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] relative" style={{background:"linear-gradient(145deg,#FFF0EB,#FFD23F22)"}}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="w-28 h-28 rounded-full flex items-center justify-center text-5xl mb-4" style={{background:"#FF6B3522"}}>👩</div>
                    <p className="font-zen text-slate-600 text-sm">なな（代表）</p>
                    <p className="font-outfit text-slate-400 text-xs">Founder & Representative</p>
                  </div>
                  {/* Tag */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <div className="bg-white rounded-2xl p-4 shadow-sm">
                      <p className="font-outfit font-bold text-sm" style={{color:"#FF6B35"}}>TOM Japan 代表</p>
                      <p className="font-zen text-xs text-slate-500 mt-1">「困りごとが、宝になる社会へ」</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* テキスト */}
              <div className="lg:col-span-3">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-outfit font-semibold mb-4" style={{background:"#FFF0EB",color:"#FF6B35"}}>
                  私がTOM JAPANを立ち上げたわけ
                </span>
                <h2 className="font-outfit font-bold text-3xl mb-6" style={{color:"#1E293B",lineHeight:1.3}}>
                  「この道具があれば、<br/>あの人の毎日が変わる」
                </h2>
                <div className="space-y-4 text-slate-600 font-zen leading-relaxed">
                  <p>
                    きっかけは、身近な人が「ジップロックが開けられなくて料理ができない」と話してくれたことでした。
                    市販の補助具を探してみましたが、ぴったりくるものがない。高い。届くまでに時間がかかる——。
                  </p>
                  <p>
                    「だったら作ればいいんじゃないか？」と思い、3Dプリンターで試作してみました。
                    形を変えながら何度か試して、「これ、すごく使いやすい！」という反応をもらったとき、
                    全身に鳥肌が立ちました。
                  </p>
                  <p>
                    <strong className="text-slate-800">困りごとを持つ人こそが、最高のデザイナーだ</strong>——。
                    その確信が、TOM Japanの原点です。
                    当事者が「これが欲しい」と言える場所を作り、
                    エンジニアがそれを形にする。この循環を日本中に広げたいと思い、活動を始めました。
                  </p>
                  <p>
                    まだまだ小さな団体ですが、一つひとつの「解決できた」が積み重なっています。
                    あなたの困りごとも、ぜひ聞かせてください。
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background:"#FFF0EB"}}>👩</div>
                  <div>
                    <p className="font-zen font-medium text-slate-800">なな</p>
                    <p className="text-xs text-slate-400 font-outfit">TOM Japan 代表</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* タイムライン */}
      <section className="py-24 px-5" style={{background:"#F5F0E8"}}>
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#0D9488"}}>TIMELINE</p>
              <h2 className="font-outfit font-bold text-4xl" style={{color:"#1E293B"}}>あゆみ</h2>
            </div>
          </ScrollReveal>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200 md:left-1/2" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <ScrollReveal key={i} delay={i * 80}>
                  <div className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* Dot */}
                    <div className="absolute left-3 md:left-1/2 top-4 w-7 h-7 rounded-full flex items-center justify-center text-sm -translate-x-1/2 z-10 shadow-md" style={{background:item.color}}>
                      {item.emoji}
                    </div>
                    {/* Spacer */}
                    <div className="hidden md:block w-1/2" />
                    {/* Card */}
                    <div className={`ml-14 md:ml-0 w-full md:w-[calc(50%-2rem)] bg-white rounded-2xl p-5 shadow-sm ${i%2===0?"md:ml-8":"md:mr-8"} ${item.upcoming?"opacity-70 border-2 border-dashed border-slate-300":""}`}>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="text-xs font-outfit font-semibold px-2 py-0.5 rounded-full" style={{background:item.color+"18",color:item.color}}>{item.date}</span>
                        {item.upcoming && <span className="text-xs font-outfit px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">予定</span>}
                      </div>
                      <h3 className="font-zen font-bold text-slate-800 mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-500 font-zen leading-relaxed">{item.body}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* メンバーの声 */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#8B5CF6"}}>MEMBER VOICES</p>
              <h2 className="font-outfit font-bold text-4xl" style={{color:"#1E293B"}}>メンバーの声</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {membersData.map((m, i) => (
              <ScrollReveal key={m.id} delay={i * 100}>
                <div className="rounded-3xl p-7 bg-white shadow-sm border border-slate-100 card-hover h-full">
                  {/* Quote mark */}
                  <div className="text-4xl font-serif mb-3" style={{color:m.color}}>"</div>
                  <p className="font-zen text-slate-700 leading-relaxed text-base mb-6">{m.voice}</p>
                  {/* Speaker */}
                  <div className="flex items-center gap-4 border-t border-slate-100 pt-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold" style={{background:m.color+"18",color:m.color}}>
                      {m.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-zen font-bold text-slate-800">{m.name}</p>
                      <p className="text-xs text-slate-400 font-outfit">{m.roleEn}</p>
                    </div>
                    <div className="ml-auto flex flex-wrap gap-1 justify-end">
                      {m.tags.slice(0,2).map(t => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-full font-outfit" style={{background:m.color+"18",color:m.color}}>{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={400}>
            <div className="text-center mt-10">
              <Button href="/member" variant="orange">全メンバーを見る →</Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
