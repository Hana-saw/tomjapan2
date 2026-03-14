"use client";
import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type Item = { id:number; text:string; votes:number; status:string };
type Category = { id:string; label:string; emoji:string; color:string; items:Item[] };

const statusConfig: Record<string,{dot:string;label:string}> = {
  "解決済み": {dot:"#22C55E", label:"解決済み"},
  "対応中":   {dot:"#EAB308", label:"対応中"},
  "検討中":   {dot:"#94A3B8", label:"検討中"},
};

export default function TreeClient({ categories }: { categories: Category[] }) {
  const [votes, setVotes]     = useState<Record<number,number>>({});
  const [voted, setVoted]     = useState<Set<number>>(new Set());
  const [activeId, setActive] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [newText, setNewText] = useState("");
  const [newCat,  setNewCat]  = useState(categories[0]?.id ?? "");
  const [submitted, setSubmitted] = useState(false);

  const handleVote = (id: number) => {
    if (voted.has(id)) return;
    setVotes(v => ({...v, [id]: (v[id] ?? 0) + 1}));
    setVoted(s => new Set(Array.from(s).concat(id)));
  };

  const handleSubmit = () => {
    if (!newText.trim()) return;
    setSubmitted(true);
    setTimeout(() => { setShowForm(false); setNewText(""); setSubmitted(false); }, 2500);
  };

  const filtered = activeId === "all" ? categories : categories.filter(c => c.id === activeId);
  const totalItems = categories.reduce((a,c) => a + c.items.length, 0);
  const resolved = categories.reduce((a,c) => a + c.items.filter(i=>i.status==="解決済み").length, 0);

  return (
    <div>
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          {n:totalItems,label:"集まった困りごと",emoji:"🍂",color:"#FF6B35"},
          {n:resolved,  label:"解決済み",        emoji:"✅",color:"#22C55E"},
          {n:categories.reduce((a,c)=>a+c.items.filter(i=>i.status==="対応中").length,0),label:"対応中",emoji:"🔧",color:"#EAB308"},
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 text-center shadow-sm border border-slate-100">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="font-outfit font-bold text-3xl" style={{color:s.color}}>{s.n}</div>
            <div className="text-xs text-slate-400 font-zen mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          <button onClick={()=>setActive("all")}
            className="px-4 py-2 rounded-full text-sm font-outfit font-semibold transition-all"
            style={{background:activeId==="all"?"#1E293B":"#F5F0E8",color:activeId==="all"?"#fff":"#64748B"}}>
            🌳 すべて
          </button>
          {categories.map(c => (
            <button key={c.id} onClick={()=>setActive(c.id)}
              className="px-4 py-2 rounded-full text-sm font-outfit font-semibold transition-all"
              style={{background:activeId===c.id?c.color:"#F5F0E8",color:activeId===c.id?"#fff":"#64748B"}}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>
        <button onClick={()=>setShowForm(true)}
          className="px-5 py-2.5 rounded-full text-sm font-outfit font-bold text-white shadow-sm transition-all hover:opacity-90 active:scale-95"
          style={{background:"#FF6B35"}}>
          + 困りごとを投稿
        </button>
      </div>

      {/* Categories */}
      <div className="space-y-10">
        {filtered.map((cat, ci) => (
          <ScrollReveal key={cat.id} delay={ci*80}>
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{background:cat.color+"22"}}>{cat.emoji}</div>
                <h3 className="font-outfit font-bold text-xl" style={{color:"#1E293B"}}>{cat.label}</h3>
                <span className="text-xs px-2.5 py-1 rounded-full font-outfit" style={{background:cat.color+"18",color:cat.color}}>{cat.items.length}件</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.items.map(item => {
                  const totalVotes = item.votes + (votes[item.id] ?? 0);
                  const hasVoted = voted.has(item.id);
                  const sc = statusConfig[item.status] ?? {dot:"#94A3B8",label:item.status};
                  return (
                    <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all group">
                      {/* Status dot */}
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full" style={{background:sc.dot}} />
                          <span className="text-xs font-outfit" style={{color:sc.dot}}>{sc.label}</span>
                        </div>
                        <span className="text-xs text-slate-300 font-outfit">#{item.id}</span>
                      </div>
                      {/* Text */}
                      <p className="font-zen text-slate-700 text-sm leading-relaxed mb-4">🍂 {item.text}</p>
                      {/* Vote */}
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 font-outfit">{totalVotes}人が共感</span>
                        <button
                          onClick={() => handleVote(item.id)}
                          disabled={hasVoted}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-outfit font-semibold transition-all"
                          style={{
                            background: hasVoted ? cat.color+"18" : "#F5F0E8",
                            color: hasVoted ? cat.color : "#94A3B8",
                            cursor: hasVoted ? "not-allowed" : "pointer",
                          }}>
                          {hasVoted ? "✅ 共感した！" : "👍 わかる！"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Post modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5" style={{background:"rgba(0,0,0,0.5)"}}>
          <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl" style={{animation:"popIn 0.3s cubic-bezier(.34,1.56,.64,1) forwards"}}>
            {submitted ? (
              <div className="text-center py-6">
                <div className="text-6xl mb-4">🌳</div>
                <h3 className="font-outfit font-bold text-xl text-slate-800 mb-2">ありがとうございます！</h3>
                <p className="text-slate-500 font-zen text-sm">困りごとを受け付けました。<br/>チームで確認して対応します！</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-outfit font-bold text-xl" style={{color:"#1E293B"}}>🍂 困りごとを投稿</h3>
                  <button onClick={()=>setShowForm(false)} className="text-slate-300 hover:text-slate-500 text-2xl leading-none">×</button>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-outfit text-slate-500 mb-1.5 block">カテゴリ</label>
                    <select value={newCat} onChange={e=>setNewCat(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 font-zen text-sm outline-none focus:border-teal-400 bg-white">
                      {categories.map(c => <option key={c.id} value={c.id}>{c.emoji} {c.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-outfit text-slate-500 mb-1.5 block">困りごとの内容</label>
                    <textarea value={newText} onChange={e=>setNewText(e.target.value)}
                      placeholder="例：瓶のフタが固くて開けられない…"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 font-zen text-sm outline-none focus:border-teal-400 resize-none" />
                  </div>
                  <p className="text-xs text-slate-400 font-zen">※ 投稿した内容はチームが確認した後、木に吊るされます。個人情報は含めないでください。</p>
                  <button onClick={handleSubmit} disabled={!newText.trim()}
                    className="w-full py-3 rounded-xl font-outfit font-bold text-white transition-all hover:opacity-90 disabled:opacity-40"
                    style={{background:"#FF6B35"}}>
                    🌳 木に吊るす！
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
