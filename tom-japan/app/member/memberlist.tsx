"use client";
import { useState } from "react";

type Member = {
  id: number; name: string; nameEn: string; role: string; roleEn: string;
  bio: string; voice: string; tags: string[]; color: string;
};

export default function MemberList({ members }: { members: Member[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string|null>(null);

  const allTags = Array.from(new Set(members.flatMap(m => m.tags)));

  const filtered = members.filter(m => {
    const q = query.toLowerCase();
    const matchQ = !q || m.name.includes(q) || m.role.includes(q) || m.bio.includes(q) || m.tags.some(t=>t.includes(q));
    const matchT = !activeTag || m.tags.includes(activeTag);
    return matchQ && matchT;
  });

  return (
    <div>
      {/* Search & filter */}
      <div className="mb-10">
        <div className="flex flex-col sm:flex-row gap-4 mb-5">
          <input
            type="text"
            placeholder="名前・専門分野で検索..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border-2 border-slate-200 bg-white font-zen text-sm outline-none focus:border-orange-400 transition-colors"
            style={{"--tw-ring-color":"#FF6B35"} as React.CSSProperties}
          />
          <button
            onClick={() => { setQuery(""); setActiveTag(null); }}
            className="px-5 py-3 rounded-xl border-2 border-slate-200 text-sm font-outfit text-slate-500 hover:border-slate-300 transition-colors whitespace-nowrap"
          >
            リセット
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => (
            <button key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className="text-xs px-3 py-1.5 rounded-full font-outfit font-medium transition-all"
              style={{
                background: activeTag === tag ? "#FF6B35" : "#F5F0E8",
                color: activeTag === tag ? "#fff" : "#64748B",
              }}
            >{tag}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400 font-zen">
          <div className="text-5xl mb-4">🔍</div>
          <p>該当するメンバーが見つかりませんでした</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {filtered.map(m => (
            <div key={m.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 card-hover">
              {/* Color bar */}
              <div className="h-2" style={{background:`linear-gradient(90deg,${m.color},${m.color}88)`}} />
              <div className="p-7">
                <div className="flex items-start gap-5 mb-5">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold flex-shrink-0" style={{background:m.color+"18",color:m.color}}>
                    {m.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-zen font-bold text-xl text-slate-800">{m.name}</div>
                    <div className="text-xs font-outfit text-slate-400 mb-1">{m.nameEn}</div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-outfit font-semibold" style={{background:m.color+"18",color:m.color}}>
                      {m.role}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 font-zen leading-relaxed mb-4">{m.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {m.tags.map(tag => (
                    <button key={tag}
                      onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                      className="text-xs px-2.5 py-1 rounded-full font-outfit transition-all"
                      style={{background:"#F5F0E8",color:"#64748B"}}
                    >{tag}</button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-slate-400 font-outfit mt-6 text-right">{filtered.length} / {members.length} 名表示中</p>
    </div>
  );
}
