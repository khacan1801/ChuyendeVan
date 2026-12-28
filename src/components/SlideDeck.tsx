import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Grid,
  Maximize2,
  Minimize2,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CHARACTERS,
  MEDIA_ASSETS,
  QUOTES,
  SLIDES_META,
  type GroupInfo,
  type ThemeId,
} from '../data/reportData';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { Card3D } from './Card3D';
import { AdaptationDiagram, CinemaStamp, FilmStrip, TicketBadge } from './CinemaDecor';
import { ComparisonSlide } from './ComparisonSlide';
import { FrameworkSlide } from './FrameworkSlide';
import { MiniQuizStage } from './MiniQuizStage';

interface SlideDeckProps {
  activeSlide: number;
  onChangeSlide: (next: number) => void;
  showNotes: boolean;
  overviewOpen: boolean;
  onCloseOverview: () => void;
  groupInfo: GroupInfo;
  theme: ThemeId;
  onOpenGroupModal: () => void;
  onSwitchToReport: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const JOURNEY = [
  { year: '2010', title: 'Kịch bản gốc', note: 'Chu Lai viết trước 6 năm', accent: false },
  { year: '2016', title: 'Tiểu thuyết', note: '332 trang · Giải A', accent: true },
  { year: '2022–23', title: 'Sân khấu', note: 'Kịch nói và chèo', accent: false },
  { year: '2025', title: 'Điện ảnh', note: '714 tỷ đồng · Bông Sen Vàng', accent: true },
];

const KEY_DIFFS = [
  {
    id: 'incense',
    tag: 'Biểu tượng',
    title: 'Lư hương cháy',
    novel: 'Nhà Cường (điềm lành)',
    film: 'Nhà Quang (phản chiến)',
    why: 'Đảo ngược điểm rơi biểu tượng giữa hai chiến tuyến.',
  },
  {
    id: 'sen',
    tag: 'Tâm lý',
    title: 'Nhân vật Sen',
    novel: 'Giả điên để hôi của',
    film: 'Điên thật vì chấn thương',
    why: 'Chuyển từ xung đột đạo đức sang nỗi đau chiến trường.',
  },
  {
    id: 'ta',
    tag: 'Nút thắt',
    title: 'Cái chết anh Tạ',
    novel: 'Bị bắn lén tại Long Hưng',
    film: 'Hy sinh khi cứu Sen',
    why: 'Gắn trực tiếp sự hy sinh vào tình đồng đội trên màn ảnh.',
  },
  {
    id: 'duel',
    tag: 'Kịch tính',
    title: 'Đấu tay đôi',
    novel: 'Rất hiếm (2 cảnh)',
    film: 'Dày đặc xuyên suốt',
    why: 'Giữ nhịp căng thẳng thị giác cho 124 phút chiếu rạp.',
  },
];

export function SlideDeck({
  activeSlide,
  onChangeSlide,
  showNotes,
  overviewOpen,
  onCloseOverview,
  groupInfo,
  theme,
  onOpenGroupModal,
  onSwitchToReport,
}: SlideDeckProps) {
  const total = SLIDES_META.length;
  const meta = SLIDES_META[activeSlide] ?? SLIDES_META[0];
  const [dir, setDir] = useState(1);
  const [charIdx, setCharIdx] = useState(0);
  const [diffId, setDiffId] = useState('incense');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === activeSlide) return;
    setDir(clamped > activeSlide ? 1 : -1);
    onChangeSlide(clamped);
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) void document.documentElement.requestFullscreen();
      else void document.exitFullscreen();
    } catch {
      // ignore
    }
  };

  const activeChar = CHARACTERS[charIdx] ?? CHARACTERS[0];

  const renderBody = () => {
    switch (activeSlide) {
      /* 01: Full-Bleed 3D Cinema Cover */
      case 0:
        return (
          <div className="flex h-full min-h-[560px] flex-col justify-between gap-6">
            <div className="grid flex-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                    {groupInfo.school} · Lớp {groupInfo.className} · {groupInfo.team}
                  </span>
                  <CinemaStamp label="81 NGÀY ĐÊM" sublabel="QUẢNG TRỊ · 1972" rotate={-5} />
                </div>

                <h1 className="font-display text-7xl font-bold leading-[0.88] tracking-tight text-[var(--ink)] sm:text-8xl lg:text-[7.2rem]">
                  Mưa{' '}
                  <span className="hero-accent-script cinema-title-glow italic text-[var(--accent)]">
                    Đỏ
                  </span>
                </h1>

                <div className="cinema-glow-rule h-[2px] w-32 rounded-full bg-[var(--accent)]" />

                <p className="max-w-xl text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-2xl">
                  Chuyến du hành 3D từ tiểu thuyết <strong>Chu Lai (2016)</strong> đến phim điện
                  ảnh <strong>Đặng Thái Huyền (2025)</strong>.
                </p>

                <TicketBadge
                  leftLabel="KHỞI CHIẾU"
                  leftValue="22/08/2025"
                  rightLabel="THỜI LƯỢNG"
                  rightValue="124 PHÚT"
                />

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-base font-semibold text-[var(--accent-ink)] shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  >
                    Bắt đầu trình chiếu
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenGroupModal}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/70 px-5 py-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  >
                    <Users className="h-4 w-4" />
                    Thông tin nhóm
                  </button>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[320px] lg:col-span-5 lg:max-w-[350px]">
                <Card3D
                  maxTilt={16}
                  className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
                >
                  <img
                    src={MEDIA_ASSETS.poster.src}
                    alt={MEDIA_ASSETS.poster.alt}
                    referrerPolicy="no-referrer"
                    className="cinema-ken-burns aspect-[2/3] w-full object-cover"
                  />
                </Card3D>
                <CinemaStamp
                  label="BÔNG SEN VÀNG"
                  sublabel="LIÊN HOAN PHIM 24"
                  rotate={8}
                  tone="gold"
                  className="depth-layer-2 absolute -right-4 bottom-8 shadow-xl"
                />
              </div>
            </div>

            <FilmStrip className="-mx-6 sm:-mx-12 lg:-mx-20" />
          </div>
        );

      /* 02: 3D Staggered Timeline */
      case 1:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-10">
            <div className="text-center">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                Phần I · Đặt vấn đề
              </span>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
                Chặng đường <span className="italic text-[var(--accent)]">ngược dòng</span>
              </h2>
              <p className="mt-2 text-base text-[var(--muted)] sm:text-lg">
                Kịch bản điện ảnh ra đời trước tiểu thuyết sáu năm
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-4">
              {JOURNEY.map((step, i) => (
                <Card3D key={step.year} maxTilt={12}>
                  <motion.div
                    initial={{ opacity: 0, y: 28, rotateX: -12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: EASE }}
                    className={`flex h-full flex-col justify-between rounded-xl border p-6 shadow-xl ${
                      step.accent
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-strong)] bg-[var(--surface-elevated)]'
                    }`}
                  >
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                      Mốc 0{i + 1}
                    </span>
                    <div className="my-6">
                      <p className="font-display text-5xl font-bold text-[var(--accent)]">
                        {step.year}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink)]">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[var(--ink-secondary)]">{step.note}</p>
                  </motion.div>
                </Card3D>
              ))}
            </div>
          </div>
        );

      /* 03: Literature vs Cinema 3D Diptych + Diagram */
      case 2:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <h2 className="text-center font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
              Chuyển thể là <span className="italic text-[var(--accent)]">diễn giải lại</span>
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Card3D maxTilt={8}>
                <div className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl">
                  <img
                    src={MEDIA_ASSETS.bookCover.src}
                    alt={MEDIA_ASSETS.bookCover.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full bg-black/30 object-contain p-3"
                  />
                  <div className="p-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-secondary)]">
                      332 trang sách
                    </span>
                    <h3 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                      Văn học
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                      Con chữ, độc thoại nội tâm, thư từ và nhật ký mở ra không gian tưởng tượng vô
                      tận cho người đọc.
                    </p>
                  </div>
                </div>
              </Card3D>

              <Card3D maxTilt={8}>
                <div className="overflow-hidden rounded-xl border border-[var(--accent)]/60 bg-[var(--surface)] shadow-xl">
                  <img
                    src={MEDIA_ASSETS.riverNight.src}
                    alt={MEDIA_ASSETS.riverNight.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-5">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                      124 phút phim
                    </span>
                    <h3 className="mt-1 font-display text-3xl font-semibold text-[var(--ink)]">
                      Điện ảnh
                    </h3>
                    <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                      Hình ảnh, ánh sáng, bản giao hưởng cuối phim và nhịp dựng tạo cảm xúc tức thời
                      trên màn ảnh rộng.
                    </p>
                  </div>
                </div>
              </Card3D>
            </div>

            <AdaptationDiagram />
          </div>
        );

      /* 04: Chu Lai Quote Stage */
      case 3:
        return (
          <div className="grid h-full min-h-[540px] items-center gap-10 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <Card3D maxTilt={12} className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.chuLaiClassic.src}
                  alt={MEDIA_ASSETS.chuLaiClassic.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </Card3D>
              <Card3D maxTilt={12} className="mt-8 overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.bookCover.src}
                  alt={MEDIA_ASSETS.bookCover.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover"
                />
              </Card3D>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <CinemaStamp label="380.000 TẤN BOM" sublabel="MÙA HÈ ĐỎ LỬA 1972" rotate={-3} tone="gold" />
              <blockquote className="border-l-4 border-[var(--accent)] pl-6 font-display text-3xl italic leading-snug text-[var(--ink)] sm:text-5xl">
                “Viết kiểu gì cũng không bao giờ có thể lột tả hết tinh thần Quảng Trị...”
              </blockquote>
              <p className="text-lg text-[var(--muted)]">
                — <strong className="text-[var(--ink)]">{QUOTES.chuLai.author}</strong>, tiểu thuyết{' '}
                <em>Mưa đỏ</em> (2016)
              </p>
            </div>
          </div>
        );

      /* 05: Film 2025 Stat Monoliths */
      case 4:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  Khởi chiếu 22/08/2025
                </span>
                <h2 className="mt-2 font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
                  Đạo diễn Đặng Thái Huyền
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-4 lg:col-span-6">
                <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                  <img
                    src={MEDIA_ASSETS.director.src}
                    alt={MEDIA_ASSETS.director.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover object-top"
                  />
                </Card3D>
                <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                  <img
                    src={MEDIA_ASSETS.setGroup.src}
                    alt={MEDIA_ASSETS.setGroup.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover"
                  />
                </Card3D>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {[
                { val: '50 ha', label: 'Phim trường tại Quảng Trị' },
                { val: '52 ngày', label: 'Quay trong 81 ngày đêm' },
                { val: '124 phút', label: 'Thời lượng chiếu rạp' },
              ].map((st) => (
                <Card3D key={st.label} maxTilt={10}>
                  <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 text-center shadow-xl">
                    <p className="font-display text-5xl font-bold text-[var(--accent)] sm:text-6xl">
                      {st.val}
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-secondary)] sm:text-base">
                      {st.label}
                    </p>
                  </div>
                </Card3D>
              ))}
            </div>
          </div>
        );

      /* 06: 3D Character Dossier (100% with photos) */
      case 5:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-6">
            <div className="flex flex-wrap gap-2">
              {CHARACTERS.map((c, idx) => {
                const active = idx === charIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCharIdx(idx)}
                    className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)] shadow-lg'
                        : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChar.id}
                initial={{ opacity: 0, rotateY: 16, scale: 0.96 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: -16, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="grid items-center gap-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/80 p-6 shadow-2xl md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <Card3D
                    maxTilt={14}
                    className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl"
                  >
                    <img
                      src={activeChar.image}
                      alt={activeChar.imageAlt ?? activeChar.name}
                      referrerPolicy="no-referrer"
                      className={`w-full object-cover ${
                        activeChar.imageAspect === 'landscape'
                          ? 'aspect-[4/3]'
                          : 'aspect-[3/4] max-h-[360px]'
                      } ${activeChar.imagePosition ?? 'object-top'}`}
                    />
                  </Card3D>
                </div>
                <div className="space-y-4 md:col-span-8">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                      {activeChar.faction}
                    </span>
                    <h3 className="mt-1 font-display text-4xl font-bold text-[var(--ink)] sm:text-5xl">
                      {activeChar.name}
                    </h3>
                    <p className="text-sm text-[var(--muted)]">{activeChar.actor}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4">
                      <p className="font-mono text-xs font-semibold uppercase text-[var(--accent-secondary)]">
                        Tiểu thuyết 2016
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {activeChar.novelVersion}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4">
                      <p className="font-mono text-xs font-semibold uppercase text-[var(--accent)]">
                        Phim điện ảnh 2025
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                        {activeChar.filmVersion}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        );

      /* 07: Framework Slide */
      case 6:
        return <FrameworkSlide />;

      /* 08: 4 Key Differences in 3D Grid */
      case 7:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
                  Bấm vào thẻ để xem ý nghĩa
                </span>
                <h2 className="mt-1 font-display text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
                  Bốn khác biệt tiêu biểu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => go(8)}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
              >
                Xem bảng 17 tiêu chí →
              </button>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {KEY_DIFFS.map((d) => {
                const open = diffId === d.id;
                return (
                  <Card3D key={d.id} maxTilt={8}>
                    <button
                      type="button"
                      onClick={() => setDiffId(d.id)}
                      className={`w-full cursor-pointer rounded-xl border p-5 text-left shadow-lg transition-colors ${
                        open
                          ? 'border-[var(--accent)] bg-[var(--surface-elevated)]'
                          : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                        {d.tag}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[var(--ink)]">
                        {d.title}
                      </h3>
                      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded bg-[var(--surface)] p-2.5 text-[var(--ink-secondary)]">
                          <span className="block font-mono text-[10px] uppercase text-[var(--accent-secondary)]">
                            Truyện
                          </span>
                          {d.novel}
                        </div>
                        <div className="rounded bg-[var(--accent-soft)] p-2.5 text-[var(--ink)]">
                          <span className="block font-mono text-[10px] uppercase text-[var(--accent)]">
                            Phim
                          </span>
                          {d.film}
                        </div>
                      </div>
                      {open && (
                        <p className="mt-3 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--ink-secondary)]">
                          <strong className="text-[var(--accent)]">Ý nghĩa: </strong>
                          {d.why}
                        </p>
                      )}
                    </button>
                  </Card3D>
                );
              })}
            </div>
          </div>
        );

      /* 09: Full Comparison Table */
      case 8:
        return <ComparisonSlide />;

      /* 10: Symbolic Diptych */
      case 9:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-8">
            <h2 className="text-center font-display text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
              Hai biểu tượng <span className="italic text-[var(--accent)]">chuyển mã</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.cuongStanding.src}
                  alt={MEDIA_ASSETS.cuongStanding.alt}
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                    Bản giao hưởng “Mưa đỏ”
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    Từ những trang nhật ký và thư tay trong tiểu thuyết chuyển hóa thành âm nhạc
                    giao hưởng ngân vang cuối phim.
                  </p>
                </div>
              </Card3D>
              <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--accent)]/60 bg-[var(--surface)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.battleArch.src}
                  alt={MEDIA_ASSETS.battleArch.alt}
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                    Lư hương & Khăn rằn
                  </h3>
                  <p className="mt-2 text-sm text-[var(--ink-secondary)]">
                    Những vật chứng đời thường mang sức nặng hòa giải và kết nối nỗi đau chung của
                    hai phía chiến tuyến.
                  </p>
                </div>
              </Card3D>
            </div>
          </div>
        );

      /* 11: Box Office & Awards */
      case 10:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center gap-8 text-center">
            <div className="flex justify-center">
              <CinemaStamp label="BÔNG SEN VÀNG 2025" sublabel="LHP VIỆT NAM LẦN 24" rotate={-3} tone="gold" />
            </div>
            <div>
              <p className="font-display text-7xl font-bold text-[var(--accent)] sm:text-8xl">
                714 tỷ
              </p>
              <p className="mt-2 text-lg text-[var(--ink-secondary)]">
                Doanh thu phòng vé & hiện tượng văn hóa năm 2025
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.awardsLift.src}
                  alt={MEDIA_ASSETS.awardsLift.alt}
                  referrerPolicy="no-referrer"
                  className="h-48 w-full object-cover"
                />
              </Card3D>
              <Card3D maxTilt={10} className="overflow-hidden rounded-xl border border-[var(--border-strong)] shadow-xl">
                <img
                  src={MEDIA_ASSETS.awardsBanner.src}
                  alt={MEDIA_ASSETS.awardsBanner.alt}
                  referrerPolicy="no-referrer"
                  className="h-48 w-full object-cover"
                />
              </Card3D>
            </div>
          </div>
        );

      /* 12: Quiz Stage */
      case 11:
        return <MiniQuizStage />;

      /* 13: Closing Credits */
      default:
        return (
          <div className="flex h-full min-h-[540px] flex-col items-center justify-center gap-6 text-center">
            <CinemaStamp label="PHẦN III · KẾT LUẬN" sublabel="BÁO CÁO CHUYÊN ĐỀ VĂN" rotate={-2} />
            <h2 className="font-display text-5xl font-bold text-[var(--ink)] sm:text-7xl">
              Cảm ơn đã <span className="italic text-[var(--accent)]">lắng nghe</span>
            </h2>
            <p className="max-w-2xl text-lg text-[var(--ink-secondary)]">
              <em>Mưa đỏ</em> là minh chứng sống động cho sức sống của văn học khi bước lên màn ảnh:
              thay đổi để chạm tới đại chúng, nhưng vẫn giữ trọn linh hồn bi tráng của Thành cổ 1972.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onSwitchToReport}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-base font-semibold text-[var(--accent-ink)] shadow-lg hover:scale-[1.03]"
              >
                <FileText className="h-4 w-4" />
                Mở toàn văn báo cáo
              </button>
              <button
                type="button"
                onClick={() => go(0)}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)]"
              >
                Xem lại từ đầu
              </button>
            </div>
            <FilmStrip className="mt-6 w-full" />
          </div>
        );
    }
  };

  return (
    <main className="relative min-h-[calc(100vh-116px)] overflow-hidden bg-[var(--canvas)]">
      {/* Ambient cinematic atmosphere */}
      <AtmosphereCanvas theme={theme} intensity={activeSlide === 0 ? 'hero' : 'subtle'} />
      <div aria-hidden="true" className="cinema-spotlight" />
      <div aria-hidden="true" className="cinema-vignette absolute inset-0" />
      <div aria-hidden="true" className="film-grain absolute inset-0" />

      {/* Fullscreen toggle */}
      <button
        type="button"
        onClick={toggleFullscreen}
        title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
        className="absolute top-4 right-4 z-20 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 p-2.5 text-[var(--ink-secondary)] backdrop-blur transition-colors hover:text-[var(--ink)]"
      >
        {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </button>

      {/* 3D Perspective Stage */}
      <div className="stage-3d relative z-10 min-h-[calc(100vh-210px)] px-6 py-8 sm:px-12 lg:px-20">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.section
            key={activeSlide}
            custom={dir}
            initial={{
              opacity: 0,
              x: dir > 0 ? 120 : -120,
              z: -280,
              rotateY: dir > 0 ? 24 : -24,
              scale: 0.9,
            }}
            animate={{ opacity: 1, x: 0, z: 0, rotateY: 0, scale: 1 }}
            exit={{
              opacity: 0,
              x: dir > 0 ? -120 : 120,
              z: -260,
              rotateY: dir > 0 ? -24 : 24,
              scale: 0.9,
            }}
            transition={{ duration: 0.55, ease: EASE }}
            style={{ transformStyle: 'preserve-3d' }}
            className="h-full will-change-transform"
          >
            {renderBody()}
          </motion.section>
        </AnimatePresence>
      </div>

      {/* Bottom 3D Film-Reel Control Dock */}
      <div className="relative z-20 border-t border-[var(--border-strong)] bg-[var(--header-bg)]/90 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <button
            type="button"
            disabled={activeSlide === 0}
            onClick={() => go(activeSlide - 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Trước
          </button>

          <div className="flex flex-1 flex-col items-center gap-1.5 overflow-hidden">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
              <span className="font-semibold text-[var(--accent)]">
                {String(activeSlide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="hidden truncate sm:inline">{meta.title}</span>
            </div>
            <div className="flex max-w-full items-center gap-1.5 overflow-x-auto py-0.5">
              {SLIDES_META.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => go(idx)}
                  aria-label={`Trang ${idx + 1}: ${s.title}`}
                  className={`h-2 cursor-pointer rounded-full transition-all ${
                    idx === activeSlide
                      ? 'w-7 bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]'
                      : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={activeSlide === total - 1}
              onClick={() => go(activeSlide + 1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-transform hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Presenter Notes Drawer */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mx-auto my-3 max-w-4xl rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-4 text-sm text-[var(--ink-secondary)] shadow-xl"
          >
            <strong className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
              Ghi chú thuyết trình:
            </strong>{' '}
            {meta.speakerNote}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Slide Overview Grid */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <div className="max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-6 shadow-2xl">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-[var(--ink)]">
                  <Grid className="h-5 w-5 text-[var(--accent)]" />
                  Mục lục trình chiếu 3D
                </h3>
                <button
                  type="button"
                  onClick={onCloseOverview}
                  className="cursor-pointer rounded-full p-2 text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SLIDES_META.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      go(idx);
                      onCloseOverview();
                    }}
                    className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                      idx === activeSlide
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="mt-1 font-display text-lg font-semibold text-[var(--ink)]">
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{s.eyebrow}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
