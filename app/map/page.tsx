"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Shop = {
  id: string;
  name: string;
  address?: string;
  tags: string[];
  summary: string;
  story: string;
  interview?: string;
  // 地图点位：0~100（百分比）
  x: number;
  y: number;
};

const SHOPS: Shop[] = [
  {
    id: "cheung-hing-lee",
    name: "祥興裡朴疋頭（示例）",
    address: "深水埗（在这里填地址）",
    tags: ["老字号", "布料", "家族经营"],
    summary: "传统布料零售与老式陈列，是深水埗纺织记忆的入口之一。",
    story:
      "【在这里填店铺的详细历史】\n\n可写：开业背景、经营变化、与社区/工业的联系、空间细节（招牌、柜台、木抽屉等）。",
    interview: "【在这里填采访摘录】",
    x: 30,
    y: 42,
  },
  {
    id: "shun-cheong",
    name: "顺昌布业（示例）",
    address: "（在这里填地址）",
    tags: ["老字号", "印花", "搬迁"],
    summary: "经历市场变迁与搬迁后，仍保留传统服务方式与选布经验。",
    story: "【在这里填店铺的详细历史】",
    interview: "【在这里填采访摘录】",
    x: 55,
    y: 35,
  },
  {
    id: "third-shop",
    name: "第三家布铺（示例）",
    address: "（在这里填地址）",
    tags: ["老字号", "批发", "街坊"],
    summary: "在批发与零售之间维持平衡，连接手作、剧团与社区需求。",
    story: "【在这里填店铺的详细历史】",
    x: 62,
    y: 58,
  },
];

const ALL_TAGS = ["全部", "老字号", "布料", "印花", "搬迁", "家族经营", "批发", "街坊"];

export default function MapPage() {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("全部");
  const [selectedId, setSelectedId] = useState<string>(SHOPS[0]?.id ?? "");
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

  const selected = useMemo(
    () => SHOPS.find((s) => s.id === selectedId) ?? null,
    [selectedId]
  );

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-semibold tracking-tight">地图 Map</h1>
          <p className="mt-2 text-sm text-neutral-300">
            点击左侧店铺 → 右侧点位会高亮；点击点位 → 打开店铺档案弹窗。
          </p>
        </motion.div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 左：列表/筛选 */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <span className="text-xs text-neutral-400">搜索</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="店名 / 地址 / 关键词…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-500"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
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

            <div className="mt-5 grid gap-3">
              {filtered.map((s) => {
                const active = s.id === selectedId;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={[
                      "rounded-2xl border p-4 text-left transition",
                      active
                        ? "border-white/25 bg-white/10"
                        : "border-white/10 bg-white/5 hover:bg-white/10",
                    ].join(" ")}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="font-semibold">{s.name}</div>
                        <div className="mt-1 text-xs text-neutral-400">
                          {s.address ?? "（在这里填地址）"}
                        </div>
                      </div>
                      <span className="rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[11px] text-neutral-300">
                        {s.tags[0] ?? "标签"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-neutral-200">{s.summary}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
                      <span>点我定位</span>
                      <span className="text-neutral-600">·</span>
                      <span
                        className="underline underline-offset-4 hover:text-neutral-200"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpen(s);
                        }}
                      >
                        打开档案
                      </span>
                    </div>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-neutral-300">
                  没有匹配结果。换个关键词或标签试试。
                </div>
              )}
            </div>
          </div>

          {/* 右：地图面板 */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              {/* “炫技”背景：网格+渐变 */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.10),transparent_45%),radial-gradient(circle_at_70%_70%,rgba(255,255,255,0.06),transparent_45%)]" />
              <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:32px_32px]" />

              {/* 标题栏 */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <div className="text-sm font-semibold">深水埗 · 点位示意</div>
                  <div className="mt-1 text-xs text-neutral-400">
                    这是“示意地图”。以后可以升级成真实地图服务。
                  </div>
                </div>
                {selected && (
                  <button
                    onClick={() => setOpen(selected)}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200 hover:bg-white/10"
                  >
                    查看 {selected.name} →
                  </button>
                )}
              </div>

              {/* 地图区域 */}
              <div className="relative aspect-[16/10]">
                {/* 点位 */}
                {filtered.map((s) => {
                  const isActive = s.id === selectedId;
                  return (
                    <motion.button
                      key={s.id}
                      onClick={() => {
                        setSelectedId(s.id);
                        setOpen(s);
                      }}
                      style={{
                        left: `${s.x}%`,
                        top: `${s.y}%`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      initial={false}
                      animate={{ scale: isActive ? 1.1 : 1 }}
                    >
                      <span
                        className={[
                          "relative block size-3 rounded-full",
                          isActive ? "bg-white" : "bg-white/70",
                        ].join(" ")}
                      />
                      {/* 光晕 */}
                      <span
                        className={[
                          "absolute inset-0 -m-4 rounded-full blur-xl",
                          isActive ? "bg-white/25" : "bg-white/10",
                        ].join(" ")}
                      />
                      {/* 标签气泡 */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/60 px-3 py-1 text-xs text-neutral-200"
                        >
                          {s.name}
                        </motion.div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* 底部信息条 */}
              <div className="border-t border-white/10 px-5 py-4 text-xs text-neutral-400">
                {selected ? (
                  <div className="flex flex-col gap-1">
                    <span className="text-neutral-200">{selected.name}</span>
                    <span>{selected.address ?? "（在这里填地址）"}</span>
                  </div>
                ) : (
                  <span>从左侧选择一家店铺进行定位。</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 弹窗详情 */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute inset-0 bg-black/60"
              onClick={() => setOpen(null)}
              aria-label="Close overlay"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              className="relative w-full max-w-3xl rounded-3xl border border-white/10 bg-neutral-950 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xl font-semibold">{open.name}</div>
                  <div className="mt-1 text-xs text-neutral-400">
                    {open.address ?? "（在这里填地址）"}
                  </div>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200 hover:bg-white/10"
                >
                  关闭 ✕
                </button>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="md:col-span-2 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">店铺历史 / 叙事</div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-neutral-200">
                    {open.story}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-sm font-semibold">标签</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {open.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[11px] text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 text-sm font-semibold">采访摘录</div>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-neutral-200">
                    {open.interview ?? "（在这里填采访内容；如果暂时没有，可以先留空。）"}
                  </p>
                </div>
              </div>

              <div className="mt-6 text-xs text-neutral-400">
                提示：点位 x/y 是示意，后续我们可以换成真实地图坐标。
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
