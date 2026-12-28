import { motion } from 'framer-motion';
import { MEDIA_ASSETS } from '../data/reportData';

const FILM_FRAMES = [
  { src: MEDIA_ASSETS.battleArch.src, alt: 'Cổng vòm Thành cổ', code: '01A' },
  { src: MEDIA_ASSETS.riverNight.src, alt: 'Vượt sông Thạch Hãn', code: '02A' },
  { src: MEDIA_ASSETS.cuongStanding.src, alt: 'Nhân vật Cường', code: '03A' },
  { src: MEDIA_ASSETS.quangRuins.src, alt: 'Nhân vật Quang', code: '04A' },
  { src: MEDIA_ASSETS.taTrench.src, alt: 'Tiểu đội trưởng Tạ', code: '05A' },
  { src: MEDIA_ASSETS.squadLaugh.src, alt: 'Tiểu đội 1', code: '06A' },
  { src: MEDIA_ASSETS.awardsLift.src, alt: 'Cúp Bông Sen Vàng', code: '07A' },
];

/**
 * Animated 35mm perforated film strip displaying movie stills from Mưa đỏ.
 * Uses GPU-composited horizontal marquee animation and pauses on hover.
 */
export function FilmStrip({ className = '' }: { className?: string }) {
  const frames = [...FILM_FRAMES, ...FILM_FRAMES];

  return (
    <div
      aria-label="Cuộn phim tư liệu Mưa đỏ"
      className={`group relative overflow-hidden border-y border-[var(--border-strong)] bg-[#0c0a09] py-2 select-none ${className}`}
    >
      {/* Top sprocket holes */}
      <div className="mb-1.5 flex gap-4 px-2 opacity-60">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={`t-${i}`}
            className="h-2 w-3.5 shrink-0 rounded-[2px] bg-[#2a2522] shadow-inner"
          />
        ))}
      </div>

      {/* Scrolling frames */}
      <div className="flex w-max gap-3 px-2 cinema-film-scroll group-hover:[animation-play-state:paused]">
        {frames.map((frame, i) => (
          <figure
            key={`${frame.code}-${i}`}
            className="relative h-16 w-28 shrink-0 overflow-hidden border border-white/15 bg-black sm:h-20 sm:w-36"
          >
            <img
              src={frame.src}
              alt={frame.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span className="absolute right-1 bottom-0.5 font-mono text-[9px] tracking-widest text-amber-200/80 drop-shadow">
              {frame.code}
            </span>
          </figure>
        ))}
      </div>

      {/* Bottom sprocket holes */}
      <div className="mt-1.5 flex gap-4 px-2 opacity-60">
        {Array.from({ length: 36 }).map((_, i) => (
          <span
            key={`b-${i}`}
            className="h-2 w-3.5 shrink-0 rounded-[2px] bg-[#2a2522] shadow-inner"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Vintage archival rubber stamp / sticker badge.
 */
export function CinemaStamp({
  label,
  sublabel,
  rotate = -6,
  tone = 'accent',
  className = '',
}: {
  label: string;
  sublabel?: string;
  rotate?: number;
  tone?: 'accent' | 'gold' | 'ink';
  className?: string;
}) {
  const colorClass =
    tone === 'gold'
      ? 'border-[var(--accent-secondary)] text-[var(--accent-secondary)] bg-[color-mix(in_srgb,var(--accent-secondary)_8%,transparent)]'
      : tone === 'ink'
        ? 'border-[var(--border-strong)] text-[var(--ink-secondary)] bg-[var(--surface)]'
        : 'border-[var(--accent)] text-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_9%,transparent)]';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.25, rotate: rotate - 8 }}
      animate={{ opacity: 0.92, scale: 1, rotate }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex flex-col items-center justify-center rounded border-2 border-dashed px-3.5 py-1.5 font-mono uppercase tracking-[0.14em] backdrop-blur-[2px] ${colorClass} ${className}`}
    >
      <span className="text-[11px] font-bold leading-none sm:text-xs">{label}</span>
      {sublabel && (
        <span className="mt-0.5 text-[9px] font-medium tracking-[0.18em] opacity-80">
          {sublabel}
        </span>
      )}
    </motion.div>
  );
}

/**
 * Perforated cinema ticket stub widget for key metadata.
 */
export function TicketBadge({
  leftLabel,
  leftValue,
  rightLabel,
  rightValue,
}: {
  leftLabel: string;
  leftValue: string;
  rightLabel: string;
  rightValue: string;
}) {
  return (
    <div className="inline-flex items-stretch overflow-hidden rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono shadow-sm">
      <div className="px-3.5 py-2">
        <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">{leftLabel}</p>
        <p className="text-sm font-semibold text-[var(--ink)]">{leftValue}</p>
      </div>
      <div className="relative flex w-px items-center border-l border-dashed border-[var(--border-strong)]">
        <span className="absolute -top-1.5 -left-1.5 h-3 w-3 rounded-full bg-[var(--canvas)]" />
        <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 rounded-full bg-[var(--canvas)]" />
      </div>
      <div className="bg-[var(--accent-soft)] px-3.5 py-2">
        <p className="text-[9px] uppercase tracking-[0.16em] text-[var(--accent)]">{rightLabel}</p>
        <p className="text-sm font-semibold text-[var(--accent)]">{rightValue}</p>
      </div>
    </div>
  );
}

/**
 * Visual flow diagram: Literature -> 3 Adaptation Operations -> Cinema.
 */
export function AdaptationDiagram() {
  const steps = [
    {
      num: '01',
      title: 'Chọn lọc',
      desc: 'Rút gọn tuyến phụ từ 332 trang sách',
    },
    {
      num: '02',
      title: 'Chuyển mã',
      desc: 'Biến độc thoại nội tâm thành khuôn hình & âm thanh',
    },
    {
      num: '03',
      title: 'Tái tạo',
      desc: 'Tạo nhịp kịch tính, giữ linh hồn nguyên tác',
    },
  ];

  return (
    <div className="mt-8 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]/80 p-4 sm:p-5">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
        Sơ đồ chuyển mã nghệ thuật: Văn học → Điện ảnh
      </p>
      <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {steps.map((s, idx) => (
          <div key={s.num} className="contents">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.12, duration: 0.4 }}
              className="rounded border border-[var(--border)] bg-[var(--surface-elevated)] p-3.5"
            >
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">{s.num}</span>
              <h4 className="mt-0.5 font-display text-xl font-semibold text-[var(--ink)]">
                {s.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{s.desc}</p>
            </motion.div>
            {idx < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden font-mono text-xl font-bold text-[var(--accent)] md:inline-flex md:justify-center"
              >
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
