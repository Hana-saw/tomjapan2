import React from "react";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import Button from "@/components/Button";
import newsData from "@/data/news.json";
import worksData from "@/data/works.json";
import membersData from "@/data/members.json";

export default function HomePage() {
  const featuredNews  = newsData.slice(0, 3);
  const featuredWorks = worksData.slice(0, 3);

  return (
    <div>
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{background:"#1E293B"}}>
        {/* Animated blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-20" style={{background:"#FF6B35",filter:"blur(80px)",animation:"float 8s ease-in-out infinite"}} />
          <div className="absolute -bottom-32 -left-16 w-[400px] h-[400px] rounded-full opacity-15" style={{background:"#FFD23F",filter:"blur(70px)",animation:"float 10s ease-in-out infinite",animationDelay:"2s"}} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10" style={{background:"#0D9488",filter:"blur(100px)"}} />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:"linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",backgroundSize:"48px 48px"}} />

        {/* Floating emoji decorations */}
        <div className="absolute hidden md:block opacity-30 select-none text-5xl" style={{top:"15%",right:"8%",animation:"float 5s ease-in-out infinite"}}>🤏</div>
        <div className="absolute hidden md:block opacity-30 select-none text-4xl" style={{top:"25%",right:"22%",animation:"float 7s ease-in-out infinite",animationDelay:"1s"}}>🌳</div>
        <div className="absolute hidden md:block opacity-30 select-none text-5xl" style={{bottom:"20%",right:"12%",animation:"float 6s ease-in-out infinite",animationDelay:"2s"}}>🛠️</div>
        <div className="absolute hidden md:block opacity-25 select-none text-4xl" style={{bottom:"35%",right:"30%",animation:"float 8s ease-in-out infinite",animationDelay:"0.5s"}}>💚</div>

        <div className="relative max-w-7xl mx-auto px-5 pt-28 pb-24 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-outfit font-semibold" style={{background:"#FF6B35",color:"#fff"}}>
              🌳 Together, Our Mission
            </div>

            {/* Headline */}
            <h1 className="font-outfit font-black text-white mb-6 leading-[1.05]"
              style={{fontSize:"clamp(3rem,8vw,7rem)"}}>
              <span style={{color:"#FFD23F"}}>困りごと</span>を、<br/>
              みんなで<br/>
              <span className="relative inline-block">
                <span style={{
                  background:"linear-gradient(90deg,#FF6B35,#FFD23F)",
                  WebkitBackgroundClip:"text",
                  WebkitTextFillColor:"transparent"
                }}>解決</span>
                <span className="text-white">しよう。</span>
              </span>
            </h1>

            <p className="text-slate-300 text-xl leading-relaxed mb-10 max-w-xl font-zen">
              支援技術と3Dプリンターで、当事者とともに<br className="hidden md:block"/>
              「あったらいい」を形にする市民団体です。
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/tree" variant="orange" className="text-base px-8 py-4">
                🌳 困りごとを見る
              </Button>
              <Button href="/about" variant="outline" className="text-base px-8 py-4 text-white border-white/30 hover:bg-white/10">
                私たちについて →
              </Button>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-6 mt-14 pt-10 border-t border-white/10">
              {[
                {n:"100+",label:"補助具の配布数",emoji:"📦"},
                {n:"4名",  label:"コアメンバー",  emoji:"👥"},
                {n:"2023",  label:"年に活動開始",  emoji:"🌱"},
              ].map(s => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="text-2xl">{s.emoji}</span>
                  <div>
                    <div className="font-outfit font-black text-2xl text-white leading-none">{s.n}</div>
                    <div className="text-xs text-slate-400 font-zen mt-0.5">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-0.5 h-10 bg-white/20 rounded" style={{animation:"pulse 2s ease-in-out infinite"}} />
          <p className="text-white/30 text-xs font-outfit tracking-widest">SCROLL</p>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="py-4 overflow-hidden border-y-2" style={{background:"#FF6B35",borderColor:"#E85A26"}}>
        <div className="marquee-track">
          {[...Array(2)].map((_,ri) => (
            <div key={ri} className="flex items-center gap-8 pr-8">
              {["🤏 補助具づくり","🌳 困りごと解決","🔧 3Dプリンター","💬 当事者参画","🎪 ワークショップ","💡 支援技術（AT）","🙌 みんなで共創","🚀 Together, Our Mission"].map(t => (
                <span key={t} className="whitespace-nowrap font-outfit font-bold text-white text-sm tracking-wide">{t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* WHAT WE DO */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-14">
              <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#FF6B35"}}>WHAT WE DO</p>
              <h2 className="font-outfit font-black text-4xl md:text-5xl" style={{color:"#1E293B"}}>私たちの3つの活動</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num:"01", emoji:"🎧", title:"支援技術の普及", color:"#FF6B35", bg:"#FFF0EB",
                desc:"視線入力・スイッチ操作・AACなど、最新の支援技術（AT）を体験できる場を提供します。「こんなものがあるの？」という出会いを大切に。",
                link:"/about", linkLabel:"詳しく見る"
              },
              {
                num:"02", emoji:"🤏", title:"3Dプリンターで補助具づくり", color:"#0D9488", bg:"#CCFAF6",
                desc:"当事者の「こんな道具があったら」という声を、エンジニアが3Dプリンターで形に。ジップロックオープナーなど多くの補助具を開発・無償配布しています。",
                link:"/works", linkLabel:"実績を見る"
              },
              {
                num:"03", emoji:"🌳", title:"困りごとを集めて解決する", color:"#8B5CF6", bg:"#F3F0FF",
                desc:"「困りごとのなる木」に声を集め、みんなで解決策を考えます。小さな声が、社会を変えるきっかけになります。",
                link:"/tree", linkLabel:"木を見に行く"
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover h-full flex flex-col" style={{background:item.bg}}>
                  <div className="p-8 flex-1">
                    <div className="flex items-start justify-between mb-6">
                      <span className="text-5xl">{item.emoji}</span>
                      <span className="font-outfit font-black text-5xl opacity-10" style={{color:item.color}}>{item.num}</span>
                    </div>
                    <h3 className="font-outfit font-bold text-xl mb-3" style={{color:"#1E293B"}}>{item.title}</h3>
                    <p className="text-sm text-slate-600 font-zen leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="px-8 pb-7">
                    <Link href={item.link} className="inline-flex items-center gap-1 text-sm font-outfit font-bold transition-opacity hover:opacity-70" style={{color:item.color}}>
                      {item.linkLabel} →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 px-5" style={{background:"#F5F0E8"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#0D9488"}}>FEATURED WORKS</p>
                <h2 className="font-outfit font-black text-4xl md:text-5xl" style={{color:"#1E293B"}}>活動実績</h2>
              </div>
              <Link href="/works" className="text-sm font-outfit font-semibold hover:opacity-70 transition-opacity" style={{color:"#0D9488"}}>
                すべて見る →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWorks.map((w, i) => (
              <ScrollReveal key={w.id} delay={i * 100}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover">
                  <div className="h-32 flex items-center justify-center text-6xl relative" style={{background:`linear-gradient(135deg,${w.color}22,${w.color}08)`}}>
                    {w.emoji}
                    <div className="absolute top-3 left-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-outfit font-semibold" style={{
                        background: w.type==="product"?"#FFF0EB":"#F0FDF4",
                        color: w.type==="product"?"#FF6B35":"#16A34A",
                      }}>{w.type==="product"?"🤏 プロダクト":"🎪 イベント"}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-zen font-bold text-slate-800 leading-snug">{w.title}</h3>
                      <span className="text-xs text-slate-300 font-outfit whitespace-nowrap ml-2">{w.year}</span>
                    </div>
                    <p className="text-xs text-slate-500 font-zen leading-relaxed mb-3 line-clamp-3">{w.description}</p>
                    <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
                      <span className="text-sm">📊</span>
                      <span className="text-xs font-outfit font-semibold" style={{color:w.color}}>{w.impact}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERS PREVIEW */}
      <section className="py-24 px-5" style={{background:"#FFFBF5"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#8B5CF6"}}>MEMBERS</p>
                <h2 className="font-outfit font-black text-4xl md:text-5xl" style={{color:"#1E293B"}}>メンバー</h2>
              </div>
              <Link href="/member" className="text-sm font-outfit font-semibold hover:opacity-70 transition-opacity" style={{color:"#8B5CF6"}}>
                全員を見る →
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {membersData.map((m, i) => (
              <ScrollReveal key={m.id} delay={i * 80}>
                <div className="bg-white rounded-3xl p-6 text-center shadow-sm border border-slate-100 card-hover">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold mx-auto mb-4" style={{background:m.color+"18",color:m.color}}>
                    {m.name.charAt(0)}
                  </div>
                  <div className="font-zen font-bold text-slate-800 mb-1">{m.name}</div>
                  <div className="text-xs font-outfit px-2.5 py-1 rounded-full inline-block" style={{background:m.color+"18",color:m.color}}>{m.role}</div>
                  <p className="text-xs text-slate-400 font-zen mt-3 leading-relaxed line-clamp-2">{m.bio}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-24 px-5" style={{background:"#F5F0E8"}}>
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-sm font-outfit tracking-widest mb-2" style={{color:"#FF6B35"}}>LATEST NEWS</p>
                <h2 className="font-outfit font-black text-4xl md:text-5xl" style={{color:"#1E293B"}}>最新ニュース</h2>
              </div>
              <Link href="/news" className="text-sm font-outfit font-semibold hover:opacity-70" style={{color:"#FF6B35"}}>
                すべて見る →
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredNews.map((n, i) => (
              <ScrollReveal key={n.id} delay={i*80}>
                <Link href={`/news/${n.slug}`} className="block group">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:border-orange-200 transition-all h-full flex flex-col">
                    <div className="text-4xl mb-4">{n.emoji}</div>
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="text-xs px-2.5 py-0.5 rounded-full font-outfit font-semibold" style={{background:"#FFF0EB",color:"#FF6B35"}}>{n.category}</span>
                      <time className="text-xs text-slate-400 font-outfit">{n.date}</time>
                    </div>
                    <h3 className="font-zen font-bold text-slate-800 text-sm leading-snug mb-2 group-hover:text-orange-500 transition-colors flex-1">{n.title}</h3>
                    <p className="text-xs text-slate-400 font-zen leading-relaxed line-clamp-2">{n.excerpt}</p>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TREE TEASER */}
      <section className="py-24 px-5" style={{background:"linear-gradient(160deg,#134E4A,#0D9488)"}}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <ScrollReveal>
              <p className="text-sm font-outfit tracking-widest mb-3 text-teal-300">困りごとのなる木</p>
              <h2 className="font-outfit font-black text-4xl md:text-5xl text-white mb-5 leading-tight">
                あなたの声が、<br/>解決の第一歩。
              </h2>
              <p className="text-teal-100 font-zen leading-relaxed mb-8 text-lg">
                「こんなことで困っている」という声を木に吊るしてください。
                みんなの共感が集まるほど、解決に近づいていきます。
              </p>
              <Button href="/tree" variant="yellow" className="text-base px-8 py-4">
                🌳 木を見に行く
              </Button>
            </ScrollReveal>

            {/* Visual: Tree SVG with leaves */}
            <ScrollReveal delay={200}>
              <div className="relative flex items-center justify-center">
                <div className="relative w-72 h-72">
                  {/* Tree */}
                  <svg viewBox="0 0 300 300" className="w-full h-full absolute inset-0">
                    <path d="M150 270 L150 150" stroke="#FFD23F" strokeWidth="8" strokeLinecap="round" opacity="0.6" />
                    <path d="M150 150 L90 80 M150 150 L210 80 M150 150 L100 115 M150 150 L200 115" stroke="#FFD23F" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
                    <circle cx="150" cy="60" r="50" fill="#FFD23F" opacity="0.15" />
                    <circle cx="90"  cy="70" r="35" fill="#FFD23F" opacity="0.12" />
                    <circle cx="210" cy="70" r="35" fill="#FFD23F" opacity="0.12" />
                  </svg>
                  {/* Floating leaves */}
                  {[
                    {text:"袋が開けられない",x:"10%",y:"18%",delay:"0s"},
                    {text:"重い荷物が…",x:"55%",y:"10%",delay:"0.5s"},
                    {text:"移動が大変",x:"5%",y:"55%",delay:"1s"},
                    {text:"スマホ操作",x:"58%",y:"52%",delay:"1.5s"},
                    {text:"話し相手",x:"28%",y:"75%",delay:"0.8s"},
                  ].map((leaf,i) => (
                    <div key={i} className="absolute bg-white/90 rounded-xl px-3 py-1.5 text-xs font-zen text-slate-700 shadow-sm"
                      style={{left:leaf.x,top:leaf.y,animation:`float 5s ease-in-out infinite`,animationDelay:leaf.delay}}>
                      🍂 {leaf.text}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 px-5 text-center relative overflow-hidden" style={{background:"#1E293B"}}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full opacity-10" style={{background:"#FF6B35",filter:"blur(60px)"}} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full opacity-10" style={{background:"#FFD23F",filter:"blur(60px)"}} />
        </div>
        <ScrollReveal>
          <div className="relative max-w-2xl mx-auto">
            <div className="text-6xl mb-6">🙌</div>
            <h2 className="font-outfit font-black text-white mb-5" style={{fontSize:"clamp(2rem,5vw,4rem)",lineHeight:1.1}}>
              一緒に、<span style={{color:"#FFD23F"}}>変えていきませんか？</span>
            </h2>
            <p className="text-slate-400 font-zen text-lg leading-relaxed mb-10">
              エンジニア・デザイナー・福祉職・学生——<br/>
              バックグラウンドを問わず、あなたの力を活かせる場所があります。
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button href="/about" variant="orange" className="text-base px-8 py-4">私たちについて →</Button>
              <Button href="/story" variant="outline" className="text-base px-8 py-4 text-white border-white/20 hover:bg-white/10">Our Story を読む</Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
