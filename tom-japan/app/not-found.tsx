import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center px-5 text-center"
      style={{ background: "#FFFBF5" }}
    >
      <div className="text-8xl mb-4">🌳</div>
      <h1 className="font-outfit font-black text-3xl md:text-4xl mb-2" style={{ color: "#1E293B" }}>
        404
      </h1>
      <p className="font-zen text-slate-600 mb-6 max-w-md">
        お探しのページが見つかりませんでした。
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-outfit font-semibold text-white transition-opacity hover:opacity-90"
        style={{ background: "#FF6B35" }}
      >
        ← トップへ戻る
      </Link>
    </div>
  );
}
