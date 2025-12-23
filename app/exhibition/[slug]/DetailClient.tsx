"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function DetailClient({ slug }: { slug: string }) {
  // 你原来下面的 data / 动画 / 弹窗 / UI 全部保留


  // 你原来这里的 data / 动画 / 弹窗 / UI 全部保留

  // ✅ 这里是“假数据”，之后你把它换成你真实的店铺资料即可
  const data = {
    title: "（在这里填店铺名称）",
    subtitle: "（一句话简介 / 老字号标签 / 关键词）",
    year: "（创立年份）",
    address: "（地址）",
    tags: ["老字号", "布料", "深水埗"],
    timeline: [
      { year: "1971", text: "（重要事件 1）" },
      { year: "1990s", text: "（重要事件 2）" },
      { year: "2020s", text: "（重要事件 3）" },
    ],
    interview: [
      { q: "（采访问题 1）", a: "（采访回答 1）" },
      { q: "（采访问题 2）", a: "（采访回答 2）" },
    ],
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* 顶部渐变 */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_15%_15%,rgba(255,255,255,0.10),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_80%_20%,rgba(255,255,255,0.06),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-10">
        {/* 返回 */}
        <div className="flex items-center justify-between">
          <Link
            href="/exhibition"
            className="text-sm text-neutral-300 hover:text-white"
          >
            ← 返回 Exhibition
          </Link>

          <div className="text-xs text-neutral-400">
            Slug: <span className="text-neutral-200">{slug}</span>

          </div>
        </div>

        {/* 标题区 */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <h1 className="text-4xl font-semibold tracking-tight">
            {data.title}
          </h1>
          <p className="mt-3 text-neutral-300">{data.subtitle}</p>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs text-neutral-400">创立年份</div>
              <div className="mt-1 text-lg font-medium">{data.year}</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
              <div className="text-xs text-neutral-400">地址</div>
              <div className="mt-1 text-lg font-medium">{data.address}</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {data.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.header>

        {/* 内容区 */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* 时间线 */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-lg font-semibold">时间线</h2>
            <p className="mt-2 text-sm text-neutral-300">
              （在这里放你整理的关键年份与事件，之后可以接上 Timeline 页面）
            </p>

            <div className="mt-5 space-y-3">
              {data.timeline.map((item) => (
                <div
                  key={item.year}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="w-20 shrink-0 text-sm font-semibold text-neutral-200">
                    {item.year}
                  </div>
                  <div className="text-sm text-neutral-300">{item.text}</div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 采访摘录 */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-lg font-semibold">采访摘录</h2>
            <p className="mt-2 text-sm text-neutral-300">
              （这里放你采访到的“外冷内热”“手艺传承”“街坊关系”等内容）
            </p>

            <div className="mt-5 space-y-4">
              {data.interview.map((qa, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-black/20 p-4"
                >
                  <div className="text-xs text-neutral-400">Q</div>
                  <div className="mt-1 text-sm text-neutral-200">{qa.q}</div>

                  <div className="mt-3 text-xs text-neutral-400">A</div>
                  <div className="mt-1 text-sm text-neutral-300">{qa.a}</div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* 图片占位 */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6"
        >
          <h2 className="text-lg font-semibold">图像与材料</h2>
          <p className="mt-2 text-sm text-neutral-300">
            （在这里放：老照片、店铺门面、布料细节、你们 field trip 拍的图）
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/3] rounded-2xl border border-white/10 bg-black/30"
              />
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
