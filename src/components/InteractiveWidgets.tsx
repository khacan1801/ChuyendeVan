import { useState } from 'react';
import {
  CHARACTERS,
  COMPARISON_ROWS,
  type DiffCategory,
} from '../data/reportData';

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

export function CharacterExplorer() {
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const active = CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-stretch">
      {/* Left: Character Index */}
      <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-3">
        <div className="mb-2 px-2 pt-1 text-xs text-[var(--muted)]">
          Chọn nhân vật để đối chiếu nguyên tác &amp; bản phim
        </div>
        <div className="divide-y divide-[var(--border)]">
          {CHARACTERS.map((char) => {
            const isSelected = char.id === active.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => setSelectedId(char.id)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--canvas)]'
                }`}
              >
                <span className="font-medium text-sm">{char.name}</span>
                <span className="text-xs text-[var(--muted)] whitespace-nowrap">{char.faction}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Selected Dossier */}
      <div className="lg:col-span-7 flex flex-col justify-between border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border)] pb-4">
            <div>
              <p className="text-xs text-[var(--muted)]">{active.faction}</p>
              <h3 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                {active.name}
              </h3>
            </div>
            <p className="text-xs text-[var(--muted)]">
              Diễn viên <span className="font-medium text-[var(--ink-secondary)]">{active.actor}</span>
            </p>
          </div>

          {active.image && (
            <figure className="mt-5">
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={active.image}
                  alt={active.imageAlt ?? active.name}
                  referrerPolicy="no-referrer"
                  className={`w-full object-cover ${
                    active.imageAspect === 'landscape'
                      ? 'aspect-[16/9]'
                      : 'aspect-[4/3] max-h-[300px]'
                  } ${active.imagePosition ?? 'object-top'}`}
                />
              </div>
              {active.imageCaption && (
                <figcaption className="mt-1.5 text-xs text-[var(--muted)]">
                  {active.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="border-t border-[var(--border)] pt-3">
              <p className="font-mono text-xs font-medium text-[var(--accent-secondary)]">
                Tiểu thuyết (2016)
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {active.novelVersion}
              </p>
            </div>
            <div className="border-t border-[var(--border)] pt-3">
              <p className="font-mono text-xs font-medium text-[var(--accent)]">
                Phim điện ảnh (2025)
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {active.filmVersion}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--ink)]">
          <span className="font-semibold text-[var(--accent)]">Nhận định chuyển thể. </span>
          {active.keyInsight}
        </div>
      </div>
    </div>
  );
}

interface ComparisonTableProps {
  /** Force showing all rows when printing */
  forceAll?: boolean;
}

export function ComparisonTable({ forceAll = false }: ComparisonTableProps) {
  const [filter, setFilter] = useState<DiffCategory>('all');
  const rows =
    forceAll || filter === 'all'
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((r) => r.category === filter);

  return (
    <div className="space-y-4">
      {/* Segmented interactive filter tabs */}
      {!forceAll && (
        <div
          role="tablist"
          aria-label="Lọc nhóm khác biệt"
          className="no-print flex flex-wrap items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] p-1 w-fit"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
                <span className={`ml-1.5 font-mono tabular-nums ${active ? 'opacity-90' : 'opacity-70'}`}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Editorial Comparison Matrix */}
      <div className="overflow-x-auto border border-[var(--border)] bg-[var(--surface-elevated)]">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border-strong)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)]">
              <th className="w-[20%] px-4 py-3">Tiêu chí</th>
              <th className="w-[11%] px-3 py-3">Nhóm</th>
              <th className="w-[28%] px-4 py-3 text-[var(--accent)]">Phim “Mưa đỏ” (2025)</th>
              <th className="w-[28%] px-4 py-3 text-[var(--accent-secondary)]">Tiểu thuyết (2016)</th>
              <th className="w-[13%] px-3 py-3">Ghi chú</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)] text-sm">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="align-top transition-colors hover:bg-[var(--surface)]"
              >
                <td className="px-4 py-3 font-medium text-[var(--ink)]">{row.criterion}</td>
                <td className="px-3 py-3 text-xs text-[var(--muted)] whitespace-nowrap">
                  {row.categoryLabel}
                </td>
                <td className="px-4 py-3 leading-relaxed text-[var(--ink-secondary)]">
                  {row.film}
                </td>
                <td className="px-4 py-3 leading-relaxed text-[var(--ink-secondary)]">
                  {row.novel}
                </td>
                <td className="px-3 py-3 text-xs leading-relaxed text-[var(--muted)]">
                  {row.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
