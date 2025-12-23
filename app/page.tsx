"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* 背景层：柔光 + 细网格 */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(600px_circle_at_20%_20%,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_80%_30%,rgba(255,255,255,0.06),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:48px_48px]" />
      </div>

      {/* 顶部导航 */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-neutral-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold tracking-wide">
            SSP Heritage
          </Link>

          <nav className="hidden gap-6 text-sm text-white/70 md:flex">
            <Link className="hover:text-white" href="/exhibition">
              Exhibition
            </Link>
            <Link className="hover:text-white" href="/map">
              Map
            </Link>
            <Link className="hover:text-white" href="/timeline">
              Timeline
            </Link>
            <Link className="hover:text-white" href="/about">
              About
            </Link>
            <Link className="hover:text-white" href="/references">
              References
            </Link>
          </nav>

          <Link
            href="/exhibition"
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10"
          >
            Enter →
          </Link>
        </div>
      </header>

      {/* 主视觉 */}
      <section className="relative mx-auto max-w-6xl px-6 pt-16 pb-10 md:pt-24">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
        >
          织城深水埗
          <br />
          <span className="text-white/70">阅读社区的文化记忆</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg"
        >
          本项目以深水埗的老字号布料铺为切口，沿着店铺的时间线、空间位置与口述片段，
          拼接社区的工业遗产与日常生活史。在这里，你可以浏览展品、按主题筛选、在地图上定位，
          也可以通过时间线追踪“布”的流动如何映照街区变迁。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Link
            href="/exhibition"
            className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-neutral-950 hover:bg-white/90"
          >
            浏览展品（Exhibition）
          </Link>
          <Link
            href="/timeline"
            className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            看时间线（Timeline）
          </Link>
          <Link
            href="/map"
            className="rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 hover:bg-white/10"
          >
            打开地图（Map）
          </Link>
        </motion.div>
      </section>

      {/* 三块内容预览卡 */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 pb-16 md:grid-cols-3">
        {[
          {
            title: "店铺档案",
            desc: "店名、地址、创立年份、招牌产品与照片位。",
            hint: "（在 Exhibition 里填）",
          },
          {
            title: "口述与片段",
            desc: "采访摘要、原话节选、现场观察与“外冷内热”的细节。",
            hint: "（在 Exhibition 详情页填）",
          },
          {
            title: "时间线与街区",
            desc: "把店铺变迁与深水埗的工业/商业转型放在同一条线上。",
            hint: "（在 Timeline 里填）",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)]"
          >
            <div className="text-sm font-semibold">{c.title}</div>
            <div className="mt-2 text-sm leading-relaxed text-white/70">
              {c.desc}
            </div>
            <div className="mt-4 text-xs text-white/50">{c.hint}</div>
          </div>
        ))}
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} SSP Heritage · Student Project</div>
          <div className="text-white/40">Made with Next.js + Tailwind</div>
        </div>
      </footer>
    </main>
  );
}
