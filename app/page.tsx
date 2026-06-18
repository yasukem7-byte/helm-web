import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-white font-sans flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-xl">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-sm font-bold">H</div>
          <span className="text-2xl font-black text-white">HELM.</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-black mb-4 text-white">
          Web制作の<span className="text-[#3b82f6]">現在地</span>
        </h1>
        <p className="text-[#8b949e] mb-10 leading-relaxed">
          ノーコード・WordPress・Next.js——<br />
          それぞれの特性を整理した、クライアント向け資料です。
        </p>
        <Link
          href="/web-trends"
          className="inline-block px-8 py-4 rounded-lg bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold text-lg transition-colors"
        >
          レポートを見る →
        </Link>
      </div>
    </div>
  );
}
