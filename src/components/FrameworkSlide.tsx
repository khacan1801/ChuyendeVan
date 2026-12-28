import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { COMPARATIVE_FRAMEWORK } from '../data/reportData';

type FrameworkTab = 'similar' | 'different';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function FrameworkSlide() {
  const [tab, setTab] = useState<FrameworkTab>('similar');

  const isSimilar = tab === 'similar';
  const contentPoints = isSimilar
    ? COMPARATIVE_FRAMEWORK.similarContent
    : COMPARATIVE_FRAMEWORK.diffContent;
  const artPoints = isSimilar
    ? COMPARATIVE_FRAMEWORK.similarArt
    : COMPARATIVE_FRAMEWORK.diffArt;
  const reasonText = isSimilar
    ? COMPARATIVE_FRAMEWORK.similarReason
    : COMPARATIVE_FRAMEWORK.diffReason;
  const reasonLabel = isSimilar ? 'Ý 7 · Lý giải tương đồng' : 'Ý 10 · Lý giải khác biệt';

  return (
    <div className="flex h-full min-h-[540px] flex-col justify-between gap-5">
      {/* Header + Segmented Toggle with gliding pill */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            Khung so sánh 13 ý trọng tâm
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
            {isSimilar ? 'Điểm tương đồng giữa hai bản' : 'Điểm khác biệt giữa hai bản'}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Chọn trục so sánh"
          className="relative flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-1"
        >
          {(
            [
              { id: 'similar', label: 'Giống nhau (5 + 5 ý)' },
              { id: 'different', label: 'Khác nhau (5 + 6 ý)' },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`relative z-10 cursor-pointer whitespace-nowrap rounded px-4 py-2 text-sm font-semibold transition-colors sm:text-base ${
                  active ? 'text-[var(--accent-ink)]' : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="fw-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded bg-[var(--accent)] shadow-sm"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Polarity Banner: visually distinguishes "Gặp gỡ" vs "Rẽ nhánh" */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`banner-${tab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: EASE_SMOOTH }}
          className={`flex flex-wrap items-center justify-center gap-3 rounded-md border px-4 py-2 text-sm font-medium sm:text-base ${
            isSimilar
              ? 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink-secondary)]'
              : 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]'
          }`}
        >
          {isSimilar ? (
            <>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-secondary)]">
                Tiểu thuyết 2016
              </span>
              <span className="rounded-full bg-[var(--surface-elevated)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--ink)]">
                =
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Phim điện ảnh 2025
              </span>
              <span className="text-[var(--muted)]">·</span>
              <span>Cùng chung ký ức 81 ngày đêm mùa hè năm 1972</span>
            </>
          ) : (
            <>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-secondary)]">
                Trang sách đa tuyến (332 trang)
              </span>
              <span className="rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--accent-ink)]">
                ≠
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]">
                Màn ảnh tuyến tính (124 phút)
              </span>
              <span className="text-[var(--muted)]">·</span>
              <span>Rẽ nhánh theo quy luật loại hình</span>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Two-Column Matrix: Nội dung vs Nghệ thuật */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: isSimilar ? -20 : 20, scale: 0.99 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: isSimilar ? 20 : -20, scale: 0.99 }}
          transition={{ duration: 0.34, ease: EASE_SMOOTH }}
          className="grid gap-5 md:grid-cols-2"
        >
          {/* Left Column: Nội dung */}
          <div
            className={`border-t-2 border-x border-b border-x-[var(--border-strong)] border-b-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 ${
              isSimilar ? 'border-t-[var(--border-strong)]' : 'border-t-[var(--accent)]'
            }`}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              {isSimilar ? 'Ý 5 · Giống về Nội dung (5a đến 5e)' : 'Ý 8 · Khác về Nội dung (8a đến 8e)'}
            </p>
            <ul className="mt-4 divide-y divide-[var(--border)]">
              {contentPoints.map((item, idx) => (
                <motion.li
                  key={item.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.05 + idx * 0.045, ease: EASE_SMOOTH }}
                  className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 shrink-0 rounded bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                    {item.code}
                  </span>
                  <div>
                    <p className="text-base font-semibold leading-snug text-[var(--ink)] sm:text-lg">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-[var(--ink-secondary)] sm:text-[0.98rem]">
                      {item.short}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right Column: Nghệ thuật */}
          <div
            className={`border-t-2 border-x border-b border-x-[var(--border-strong)] border-b-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 ${
              isSimilar ? 'border-t-[var(--border-strong)]' : 'border-t-[var(--accent-secondary)]'
            }`}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
              {isSimilar
                ? 'Ý 6 · Giống về Nghệ thuật (6a đến 6e)'
                : 'Ý 9 · Khác về Nghệ thuật (9a đến 9f)'}
            </p>
            <ul className="mt-4 divide-y divide-[var(--border)]">
              {artPoints.map((item, idx) => (
                <motion.li
                  key={item.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: 0.08 + idx * 0.045, ease: EASE_SMOOTH }}
                  className="flex items-start gap-3 py-2 first:pt-0 last:pb-0"
                >
                  <span className="mt-0.5 shrink-0 rounded border border-[var(--border-strong)] bg-[var(--surface)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-secondary)]">
                    {item.code}
                  </span>
                  <div>
                    <p className="text-base font-semibold leading-snug text-[var(--ink)] sm:text-[1.06rem]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-[var(--ink-secondary)] sm:text-[0.95rem]">
                      {item.short}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom: Reason + Transition Quote */}
      <div className="grid gap-4 md:grid-cols-12">
        <motion.div
          key={`reason-${tab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE_SMOOTH }}
          className="border-l-2 border-[var(--accent)] bg-[var(--surface)] px-4 py-3 md:col-span-7"
        >
          <p className="font-mono text-xs font-semibold text-[var(--accent)]">{reasonLabel}</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[0.98rem]">
            {reasonText}
          </p>
        </motion.div>
        <div className="border border-[var(--border)] bg-[var(--surface)] px-4 py-3 md:col-span-5">
          <p className="font-mono text-xs text-[var(--muted)]">Câu chuyển ý</p>
          <p className="mt-1 font-display text-sm italic leading-relaxed text-[var(--ink)] sm:text-[0.98rem]">
            “{COMPARATIVE_FRAMEWORK.transitionQuote}”
          </p>
        </div>
      </div>
    </div>
  );
}
