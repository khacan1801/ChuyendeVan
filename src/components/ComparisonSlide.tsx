import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { COMPARISON_ROWS, type DiffCategory } from '../data/reportData';

const CATEGORY_TABS: { id: DiffCategory; label: string; count: number }[] = [
  { id: 'all', label: 'Tất cả', count: COMPARISON_ROWS.length },
  {
    id: 'identity',
    label: 'Nhân dạng',
    count: COMPARISON_ROWS.filter((r) => r.category === 'identity').length,
  },
  {
    id: 'situation',
    label: 'Tình huống',
    count: COMPARISON_ROWS.filter((r) => r.category === 'situation').length,
  },
  {
    id: 'omission',
    label: 'Lược bỏ',
    count: COMPARISON_ROWS.filter((r) => r.category === 'omission').length,
  },
  {
    id: 'symbol',
    label: 'Biểu tượng',
    count: COMPARISON_ROWS.filter((r) => r.category === 'symbol').length,
  },
];

const CATEGORY_TAG_STYLE: Record<Exclude<DiffCategory, 'all'>, { label: string; marker: string }> = {
  identity: {
    label: 'Đổi nhân dạng',
    marker: 'bg-[var(--accent-secondary)]',
  },
  situation: {
    label: 'Đổi tình huống',
    marker: 'bg-[var(--accent)]',
  },
  omission: {
    label: 'Lược bỏ',
    marker: 'border border-[var(--muted)] bg-transparent',
  },
  symbol: {
    label: 'Thêm biểu tượng',
    marker: 'rotate-45 bg-[var(--accent)]',
  },
};

const ROWS_PER_PAGE = 5;
const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export function ComparisonSlide() {
  const [filter, setFilter] = useState<DiffCategory>('all');
  const [page, setPage] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [focusedRowId, setFocusedRowId] = useState<string | null>(null);

  const filteredRows =
    filter === 'all'
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((r) => r.category === filter);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / ROWS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const startIdx = safePage * ROWS_PER_PAGE;
  const visibleRows = showAll
    ? filteredRows
    : filteredRows.slice(startIdx, startIdx + ROWS_PER_PAGE);

  const handleFilterChange = (next: DiffCategory) => {
    setFilter(next);
    setPage(0);
    setFocusedRowId(null);
  };

  return (
    <div className="flex h-full min-h-[540px] flex-col justify-between gap-4">
      {/* Header + view mode switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
            Đối chiếu chi tiết · Bấm vào dòng để làm nổi bật
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
            Bảng so sánh 17 khác biệt cụ thể
          </h2>
        </div>

        <div
          role="group"
          aria-label="Chế độ xem bảng"
          className="relative flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] p-1"
        >
          {(
            [
              { val: false, label: 'Từng phần (chữ lớn)' },
              { val: true, label: `Hiện đủ ${filteredRows.length} dòng` },
            ] as const
          ).map((modeBtn) => {
            const active = showAll === modeBtn.val;
            return (
              <button
                key={String(modeBtn.val)}
                type="button"
                onClick={() => setShowAll(modeBtn.val)}
                className={`relative z-10 cursor-pointer whitespace-nowrap rounded px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cmp-mode-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded bg-[var(--accent)] shadow-sm"
                  />
                )}
                {modeBtn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category filters + pagination indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Lọc nhóm khác biệt"
          className="relative flex flex-wrap items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] p-1"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleFilterChange(tab.id)}
                className={`relative z-10 cursor-pointer whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-[var(--accent-ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cmp-cat-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded bg-[var(--accent)] shadow-sm"
                  />
                )}
                {tab.label}
                <span className={`ml-1.5 font-mono tabular-nums ${active ? 'opacity-90' : 'opacity-70'}`}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {!showAll && totalPages > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.max(0, p - 1));
                setFocusedRowId(null);
              }}
              disabled={safePage === 0}
              aria-label="Trang bảng trước"
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-elevated)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Trước</span>
            </button>
            <span className="min-w-[108px] text-center font-mono text-sm tabular-nums text-[var(--ink-secondary)]">
              Dòng {startIdx + 1} đến {Math.min(startIdx + ROWS_PER_PAGE, filteredRows.length)} / {filteredRows.length}
            </span>
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.min(totalPages - 1, p + 1));
                setFocusedRowId(null);
              }}
              disabled={safePage >= totalPages - 1}
              aria-label="Trang bảng sau"
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-elevated)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span>Sau</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Table container with two-tone visual polarity */}
      <div
        className={`overflow-x-auto border border-[var(--border-strong)] bg-[var(--surface-elevated)] ${
          showAll ? 'max-h-[430px] overflow-y-auto' : ''
        }`}
      >
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead className={showAll ? 'sticky top-0 z-10' : ''}>
            <tr className="border-b border-[var(--border-strong)] bg-[var(--surface)] text-sm font-semibold text-[var(--ink)] sm:text-base">
              <th className="w-[5%] border-t-2 border-t-[var(--border-strong)] px-3 py-3 text-center font-mono">
                STT
              </th>
              <th className="w-[20%] border-t-2 border-t-[var(--border-strong)] px-4 py-3">
                Tiêu chí
              </th>
              <th className="w-[28%] border-t-2 border-t-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 text-[var(--accent)]">
                Phim “Mưa đỏ” (2025)
              </th>
              <th className="w-[28%] border-t-2 border-t-[var(--accent-secondary)] px-4 py-3 text-[var(--accent-secondary)]">
                Tiểu thuyết (2016)
              </th>
              <th className="w-[19%] border-t-2 border-t-[var(--border-strong)] px-3 py-3">
                Ý nghĩa thay đổi
              </th>
            </tr>
          </thead>
          <AnimatePresence mode="wait">
            <motion.tbody
              key={`${filter}-${showAll ? 'all' : safePage}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_SMOOTH }}
              className={`divide-y divide-[var(--border)] ${
                showAll ? 'text-sm sm:text-base' : 'text-base sm:text-lg lg:text-[1.18rem]'
              }`}
            >
              {visibleRows.map((row, idx) => {
                const rowNumber = showAll ? idx + 1 : startIdx + idx + 1;
                const isFocused = focusedRowId === row.id;
                const isDimmed = focusedRowId !== null && !isFocused;
                const tagInfo =
                  CATEGORY_TAG_STYLE[row.category as Exclude<DiffCategory, 'all'>];

                return (
                  <tr
                    key={row.id}
                    onClick={() => setFocusedRowId((prev) => (prev === row.id ? null : row.id))}
                    className={`cursor-pointer align-top transition-all duration-200 ${
                      isFocused
                        ? 'bg-[var(--accent-soft)] shadow-[inset_4px_0_0_0_var(--accent)]'
                        : isDimmed
                        ? 'opacity-45 hover:opacity-85'
                        : 'hover:bg-[var(--surface)]'
                    }`}
                  >
                    <td className="px-3 py-3 text-center font-mono text-sm tabular-nums text-[var(--muted)]">
                      {String(rowNumber).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-3 leading-snug">
                      <p className="font-semibold text-[var(--ink)]">{row.criterion}</p>
                      <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                        <span
                          aria-hidden="true"
                          className={`inline-block h-2 w-2 shrink-0 rounded-xs ${tagInfo.marker}`}
                        />
                        {tagInfo.label}
                      </span>
                    </td>
                    <td
                      className={`border-l border-[var(--border)] px-4 py-3 leading-snug font-medium text-[var(--ink)] ${
                        isFocused ? 'bg-transparent' : 'bg-[var(--accent-soft)]/45'
                      }`}
                    >
                      {row.film}
                    </td>
                    <td className="border-l border-[var(--border)] px-4 py-3 leading-snug text-[var(--ink-secondary)]">
                      {row.novel}
                    </td>
                    <td className="border-l border-[var(--border)] px-3 py-3 text-sm leading-snug text-[var(--muted)] sm:text-[0.95rem]">
                      {row.note}
                    </td>
                  </tr>
                );
              })}
            </motion.tbody>
          </AnimatePresence>
        </table>
      </div>

      {/* Bottom dot pagination when in big-text paginated mode */}
      {!showAll && totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {Array.from({ length: totalPages }).map((_, i) => {
            const active = i === safePage;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setPage(i);
                  setFocusedRowId(null);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-xs font-medium transition-all duration-200 ${
                  active
                    ? 'scale-105 bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                Phần {i + 1}/{totalPages}
              </button>
            );
          })}
          {focusedRowId && (
            <button
              type="button"
              onClick={() => setFocusedRowId(null)}
              className="ml-2 cursor-pointer rounded-full border border-[var(--border-strong)] px-3 py-1 font-mono text-xs text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
            >
              Bỏ làm nổi dòng
            </button>
          )}
        </div>
      )}
    </div>
  );
}
