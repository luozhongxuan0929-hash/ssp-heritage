"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Shop = {
  id: string;
  name: string;          // 店名
  year?: string;         // 创立年份
  address?: string;      // 地址（可选）
  tags: string[];        // 标签（如：老字号/布料/印花/搬迁/家族经营）
  summary: string;       // 一句话简介（列表用）
  story: string;         // 详细故事（弹窗用）
  interview?: string;    // 采访摘录（弹窗用，可选）
};

const SHOPS: Shop[] = [
  {
    id: "cheung-hing-lee",
    name: "祥興裡朴疋頭（示例）",
    year: "1971",
    address: "深水埗（在这里填你的地址）",
    tags: ["老字号", "布料", "家族经营"],
    summary: "以传统布料零售与老式陈列著称，是深水埗纺织记忆的入口之一。",
    story:
      "【在这里填店铺的详细历史】\n\n可以写：开业背景、经营变化、与深水埗工业/社区的联系、你们观察到的空间细节（招牌、柜台、木抽屉、收纳方式等）。",
    interview:
      "【在这里填采访摘录】\n例如：店主对‘老客’、‘租金’、‘转型’、‘街坊’的看法（可以是简短段落）。",
  },
  {
    id: "shun-cheong",
    name: "顺昌布业（示例）",
    year: "（在这里填年份）",
    address: "（在这里填地址）",
    tags: ["老字号", "印花", "搬迁"],
    summary: "经历市场变迁与搬迁后，仍保留传统服务方式与选布经验。",
    story: "【在这里填店铺的详细历史】",
    interview: "【在这里填采访摘录】",
  },
  {
    id: "third-shop",
    name: "第三家布铺（示例）",
    year: "（在这里填年份）",
    address: "（在这里填地址）",
    tags: ["老字号", "批发", "街坊"],
    summary: "在批发与零售之间维持平衡，连接了手作、剧团与社区需求。",
    story: "【在这里填店铺的详细历史】",
  },
];

const ALL_TAGS = ["全部", "老字号", "布料", "印花", "搬迁", "家族经营", "批发", "街坊"];
const items = [
  {
    slug: "cheung-hing-lee",
    title: "祥兴里朴疋头",
    subtitle: "老字号布料铺 · 深水埗",
    year: "1971",
    tags: ["老字号", "布料", "深水埗"],
  },
  {
    slug: "shun-cheong",
    title: "顺昌布业",
    subtitle: "布料零售与印花 · 深水埗",
    year: "—",
    tags: ["布料", "深水埗"],
  },
];

export default function ExhibitionPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("全部");
  const [open, setOpen] = useState<Shop | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHOPS.filter((s) => {
      const hitQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        (s.address ?? "").toLowerCase().includes(q);

      const hitTag = activeTag === "全部" ? true : s.tags.includes(activeTag);
      return hitQuery && hitTag;
    });
  }, [query, activeTag]);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-2"
        >
          <h1 className="text-3xl font-semibold tracking-tight">展品 Exhibition</h1>
          <p className="text-sm text-neutral-300">
            以深水埗老字号布料铺为线索：店铺档案、口述与片段化观察，拼接社区的工业与日常。
          </p>
        </motion.div>

        {/* 搜索 + 标签筛选 */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className="text-xs text-neutral-400">搜索</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="输入店名 / 地址 / 关键词…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {ALL_TAGS.map((t) => {
              const active = t === activeTag;
              return (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={[
                    "rounded-full px-3 py-1 text-xs transition",
                    active
                      ? "bg-white text-black"
                      : "border border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10",
                  ].join(" ")}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

       {/* 卡片列表 */}
<div className="mt-8 grid gap-4 md:grid-cols-2">
  {filtered.map((s) => (
    <Link key={s.id} href={`/exhibition/${s.id}`} className="block">
      <motion.div
        layout
        className="group w-full text-left rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-lg font-semibold">{s.name}</div>
            <div className="mt-1 text-xs text-neutral-400">
              {s.year ? `创立：${s.year}` : "创立：（待补）"}
              {s.address ? ` · ${s.address}` : ""}
            </div>
          </div>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200">
            详情 →
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-neutral-200">{s.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {s.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[11px] text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 text-xs text-neutral-400 group-hover:text-neutral-300">
          点击打开“店铺档案卡”
        </div>
      </motion.div>
    </Link>
  ))}
</div>
      </div>
    </main>
  );
}
