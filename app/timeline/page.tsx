"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TimelineEvent = {
  id: string;
  year: string;
  title: string;
  subtitle?: string;
  tags: string[];
  summary: string;
  details: string;
};

const EVENTS: TimelineEvent[] = [
  {
    id: "1960s-industrial",
    year: "1960s–1970s",
    title: "工业与制衣网络扩张",
    subtitle: "深水埗的生产与街区劳动节奏",
    tags: ["工业", "制衣", "社区"],
    summary:
      "纺织、制衣与配套行业聚集，形成从原料到成衣的街区生产网络。",
    details:
      "【在这里填详细内容】\n\n可写：工厂/作坊、配套行业、街坊生活节奏、空间如何承载生产与交易。",
  },
  {
    id: "fabric-market-memory",
    year: "1980s–1990s",
    title: "布料零售与市场记忆",
    subtitle: "从批发到零售的街道经济",
    tags: ["布料", "市场", "转型"],
    summary:
      "布铺、配件店与小型批发网络让深水埗成为“找得到材料”的地方。",
    details:
      "【在这里填详细内容】\n\n可写：老字号店铺出现/繁荣、客户群变化、空间陈列、招牌与街景。",
  },
  {
    id: "relocation-change",
    year: "2000s",
    title: "搬迁与业态调整",
    subtitle: "市场清拆、店铺迁移与经营策略",
    tags: ["搬迁", "更新", "适应"],
    summary:
      "部分商户经历清拆或租金压力，搬迁或转型，留下空间与记忆的断裂感。",
    details:
      "【在这里填详细内容】\n\n可写：清拆/搬迁、租金、客源变化、如何维持老客与新客。",
  },
  {
    id: "genz-creative",
    year: "2010s–Now",
    title: "手作与创意再连结",
    subtitle: "戏服、手作、学生项目与新需求",
    tags: ["手作", "创意", "再连结"],
    summary:
      "新世代的手作、剧团与创意需求，让老布铺在新语境里被重新看见。",
    details:
      "【在这里填详细内容】\n\n可写：新客群如何使用布料、社媒影响、工作坊/合作、文化遗产叙事。",
  },
];

const ALL_TAGS = ["全部", "工业", "制衣", "社区", "布料", "市场", "转型", "搬迁", "更新", "适应", "手作", "创意", "再连结"];

export default function TimelinePage() {
  const [activeTag, setActiveTag] = useState<string>("全部");
  const [open, setOpen] = useState<TimelineEvent | null>(null);

  const filtered = useMemo(() => {
    if (activeTag === "全部") return EVENTS;
    return EVENTS.filter((e) => e.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-semibold tracking-tight">时间线 Timeline</h1>
          <p className="mt-2 text-sm text-neutral-300">
            把“店铺变化”放回街区历史中：工业—市场—搬迁—再连结。
          </p>
        </motion.div>

        {/* 标签筛选 */}
        <div className="mt-6 flex flex-wrap gap-2">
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

        {/* 时间线主体 */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* 左：年份轨道 */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold">导航</div>
              <div className="mt-3 space-y-2">
                {filtered.map((e) => (
                  <a
                    key={e.id}
                    href={`#${e.id}`}
                    className="block rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-neutral-200 hover:bg-white/10"
                  >
                    <div className="text-xs text-neutral-400">{e.year}</div>
                    <div className="font-medium">{e.title}</div>
                  </a>
                ))}
              </div>

              <div className="mt-5 text-xs text-neutral-400">
                提示：点击右侧卡片也能打开详情弹窗。
              </div>
            </div>
          </div>

          {/* 右：事件卡片 */}
          <div className="lg:col-span-8">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 overflow-hidden">
              {/* 背景网格 + 渐变 */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.10] [background-image:linear-gradient(to_right,rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.10),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.06),transparent_45%)]" />

              <div className="relative space-y-8">
                {filtered.map((e, idx) => (
                  <motion.section
                    key={e.id}
                    id={e.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.4, delay: idx * 0.03 }}
                    className="grid gap-4 md:grid-cols-12"
                  >
                    {/* 左：时间点 */}
                    <div className="md:col-span-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="size-3 rounded-full bg-white" />
                          <div className="absolute inset-0 -m-4 rounded-full bg-white/15 blur-xl" />
                        </div>
                        <div className="text-sm font-semibold">{e.year}</div>
                      </div>
                      <div className="mt-3 h-px w-full bg-white/10 md:hidden" />
                    </div>

                    {/* 右：卡片 */}
                    <button
                      onClick={() => setOpen(e)}
                      className="md:col-span-9 rounded-2xl border border-white/10 bg-black/20 p-5 text-left hover:bg-white/10 transition"
                    >
                      <div className="text-lg font-semibold">{e.title}</div>
                      {e.subtitle && (
                        <div className="mt-1 text-sm text-neutral-300">{e.subtitle}</div>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        {e.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-neutral-300"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-neutral-200">
                        {e.summary}
                      </p>

                      <div className="mt-4 text-xs text-neutral-400 underline underline-offset-4">
                        点击展开详情 →
                      </div>
                    </button>
                  </motion.section>
                ))}
              </div>
            </div>

            <div className="mt-4 text-xs text-neutral-400">
              你们之后可以把“每一家老字号”的关键节点也插入时间线（会更像展览叙事）。
            </div>
          </div>
        </div>
      </div>

      {/* 详情弹窗 */}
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
                  <div className="text-xs text-neutral-400">{open.year}</div>
                  <div className="mt-1 text-xl font-semibold">{open.title}</div>
                  {open.subtitle && (
                    <div className="mt-1 text-sm text-neutral-300">{open.subtitle}</div>
                  )}
                </div>
                <button
                  onClick={() => setOpen(null)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-200 hover:bg-white/10"
                >
                  关闭 ✕
                </button>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="text-sm font-semibold">详细叙事</div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-neutral-200">
                  {open.details}
                </p>
              </div>

              <div className="mt-5 text-xs text-neutral-400">
                你可以把“采访摘录/口述史”放进 details（很像展览里的展签+口述片段）。
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
