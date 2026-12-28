import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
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

const EASE_CINEMA = [0.16, 1, 0.3, 1] as const;

/** Smoothly counts up to a target integer when mounted */
function CountUpNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 42, damping: 16 });
  const rounded = useTransform(spring, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    mv.set(target);
  }, [mv, target]);

  return <motion.span>{rounded}</motion.span>;
}

const SPOTLIGHT_DIFFS = [
  {
    id: 'incense',
    tag: '01 · Biểu tượng',
    kind: 'Đảo ý nghĩa',
    title: 'Lư hương cháy',
    novel: 'Nhà Cường (mang nghĩa tích cực)',
    film: 'Nhà Quang (hàm ý phản đối)',
    impact: 'Đảo ngược điểm rơi biểu trưng giữa hai phía chiến tuyến.',
  },
  {
    id: 'sen',
    tag: '02 · Tâm lý',
    kind: 'Đổi tâm lý',
    title: 'Nhân vật Sen',
    novel: 'Giả điên để hôi của',
    film: 'Bị điên thật',
    impact: 'Chuyển từ xung đột đạo đức sang nỗi đau chấn thương chiến trường.',
  },
  {
    id: 'ta',
    tag: '03 · Nút thắt',
    kind: 'Đổi nút thắt',
    title: 'Cái chết anh Tạ',
    novel: 'Bị bắn lén tại Long Hưng',
    film: 'Hy sinh khi cứu Sen',
    impact: 'Gắn sự hy sinh trực tiếp vào tình đồng đội ngay trên khuôn hình.',
  },
  {
    id: 'duel',
    tag: '04 · Kịch tính',
    kind: 'Tăng kịch tính',
    title: 'Đấu tay đôi',
    novel: 'Rất hiếm (chỉ 2 cảnh)',
    film: 'Dày đặc xuyên suốt phim',
    impact: 'Đẩy cao đối đầu trực diện nhằm giữ nhịp căng thẳng chiếu rạp.',
  },
];

const SHORT_CHAR_COMPARE: Record<string, { novel: string; film: string }> = {
  cuong: {
    novel: 'Đặng Huy Cường, 22 tuổi, viết thư và nhật ký gửi mẹ.',
    film: 'Vũ Kiên Cường, năm ba, viết bản giao hưởng “Mưa đỏ”.',
  },
  quang: {
    novel: 'Nguyễn Văn Quang, ít đấu tay đôi với Cường.',
    film: 'Nguyễn Phúc Quang, nhiều cảnh giao chiến trực diện.',
  },
  hong: {
    novel: 'Cô lái đò sông Thạch Hãn, người yêu của Cường.',
    film: 'Y tá kiêm lái đò, thăm mộ cùng mẹ Cường cuối phim.',
  },
  ta: {
    novel: 'Quê Cao Bằng, con trai 13 tuổi, bị bắn lén.',
    film: 'Quê Thanh Hóa, con gái 3-4 tuổi, hy sinh cứu Sen.',
  },
  sen: {
    novel: 'Đặc công Sài Gòn, giả điên để hôi của rồi chuộc lỗi.',
    film: 'Bị điên thật do chấn thương tâm lý chiến trường.',
  },
  binh: {
    novel: 'Quê Quảng Trị, kịp trao bản vẽ trước khi mất.',
    film: 'Quê Sài Gòn, hy sinh nhanh, không kịp trăn trối.',
  },
  hai: {
    novel: 'Công nhân điện nước quê Hà Tây.',
    film: 'Đổi quê sang Quảng Nam, thể hiện bài “Còn gì đẹp hơn”.',
  },
  'tu-tan': {
    novel: 'Tú giỏi văn. Tấn 15 tuổi, người duy nhất sống sót.',
    film: 'Giữ nguyên việc Tấn là người duy nhất còn sống.',
  },
  mothers: {
    novel: 'Tình cờ gặp nhau viếng mộ con, cùng thắp hương.',
    film: 'Mỗi người mẹ viếng mộ con mình ở phần hậu danh đề.',
  },
};

const JOURNEY_STEPS = [
  { year: '2010', title: 'Kịch bản gốc', sub: 'Chu Lai viết trước' },
  { year: '2016', title: 'Tiểu thuyết', sub: '332 trang, giải A' },
  { year: '2022-23', title: 'Sân khấu', sub: 'Kịch nói và chèo' },
  { year: '2025', title: 'Phim điện ảnh', sub: '714 tỷ đồng' },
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
  const [direction, setDirection] = useState(1);
  const [charIdx, setCharIdx] = useState(0);
  const [activeDiffId, setActiveDiffId] = useState<string>('incense');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const navigate = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === activeSlide) return;
    setDirection(clamped > activeSlide ? 1 : -1);
    onChangeSlide(clamped);
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        void document.documentElement.requestFullscreen();
      } else {
        void document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial inside restricted iframes
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 110 : -110,
      z: -240,
      rotateY: dir > 0 ? 22 : -22,
      scale: 0.9,
      filter: 'blur(3px)',
    }),
    center: {
      opacity: 1,
      x: 0,
      z: 0,
      rotateY: 0,
      scale: 1,
      filter: 'blur(0px)',
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -95 : 95,
      z: -200,
      rotateY: dir > 0 ? -18 : 18,
      scale: 0.92,
      filter: 'blur(3px)',
    }),
  };

  const activeChar = CHARACTERS[charIdx] ?? CHARACTERS[0];
  const activeShortChar = SHORT_CHAR_COMPARE[activeChar.id] ?? {
    novel: activeChar.novelVersion,
    film: activeChar.filmVersion,
  };

  const renderSlide = () => {
    switch (activeSlide) {
      /* 01: Cinematic Cover */
      case 0:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-between gap-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start justify-center text-left lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: EASE_CINEMA }}
                  className="font-mono text-sm tracking-[0.14em] uppercase text-[var(--muted)] sm:text-base"
                >
                  {groupInfo.school} · Lớp {groupInfo.className} · {groupInfo.team} · {groupInfo.schoolYear}
                </motion.p>
                <CinemaStamp label="81 NGÀY ĐÊM" sublabel="THÀNH CỔ · 1972" rotate={-4} tone="accent" />
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 26, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE_CINEMA }}
                className="mt-5 font-display text-7xl font-semibold tracking-tight text-[var(--ink)] leading-[0.94] sm:text-8xl lg:text-[7.5rem]"
              >
                Mưa <span className="hero-accent-script cinema-title-glow italic text-[var(--accent)]">Đỏ</span>
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.32, ease: EASE_CINEMA }}
                style={{ transformOrigin: 'left center' }}
                className="cinema-glow-rule my-7 h-px w-28 bg-[var(--accent)]"
              />

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: EASE_CINEMA }}
                className="max-w-2xl text-2xl leading-snug text-[var(--ink-secondary)] sm:text-[1.75rem] lg:text-[1.95rem]"
              >
                Từ tiểu thuyết của Chu Lai (2016) đến phim điện ảnh của Đặng Thái Huyền (2025)
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.48, ease: EASE_CINEMA }}
                className="mt-6"
              >
                <TicketBadge
                  leftLabel="KHỞI CHIẾU"
                  leftValue="22/08/2025"
                  rightLabel="THỜI LƯỢNG"
                  rightValue="124 PHÚT"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.56, ease: EASE_CINEMA }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-md bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-[var(--accent-ink)] transition-transform hover:scale-[1.02]"
                >
                  <span>Bắt đầu</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenGroupModal}
                  className="cursor-pointer rounded-md border border-[var(--border-strong)] px-6 py-4 text-lg font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                >
                  Điền tên nhóm
                </button>
              </motion.div>
            </div>

            <motion.figure
              initial={{ opacity: 0, scale: 0.92, rotateY: -16 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_CINEMA }}
              className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:max-w-[360px]"
            >
              <Card3D maxTilt={14} className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl">
                <img
                  src={MEDIA_ASSETS.poster.src}
                  alt={MEDIA_ASSETS.poster.alt}
                  referrerPolicy="no-referrer"
                  className="cinema-ken-burns aspect-[2/3] w-full object-cover object-center"
                />
              </Card3D>
              <CinemaStamp
                label="BÔNG SEN VÀNG"
                sublabel="LIÊN HOAN PHIM 24"
                rotate={7}
                tone="gold"
                className="depth-layer-2 absolute -right-4 bottom-8 shadow-lg"
              />
              <figcaption className="mt-2.5 text-center text-xs text-[var(--muted)]">
                Áp phích chính thức phim “Mưa đỏ” (2025)
              </figcaption>
            </motion.figure>
          </div>
          <FilmStrip className="-mx-2 sm:-mx-4" />
          </div>
        );

      /* 02: Reverse Journey */
      case 1:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="font-mono text-sm tracking-[0.16em] uppercase text-[var(--accent)] sm:text-base">
                  Chặng đường ngược dòng
                </p>
                <h2 className="mt-3 max-w-4xl font-display text-4xl font-semibold leading-tight text-[var(--ink)] sm:text-6xl">
                  Kịch bản có trước tiểu thuyết <span className="italic text-[var(--accent)]">sáu năm</span>
                </h2>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, delay: 0.15, ease: EASE_CINEMA }}
                className="hidden items-center justify-end gap-4 lg:col-span-4 lg:flex"
              >
                <img
                  src={MEDIA_ASSETS.bookCover.src}
                  alt={MEDIA_ASSETS.bookCover.alt}
                  referrerPolicy="no-referrer"
                  className="h-36 w-24 border border-[var(--border-strong)] object-cover shadow-md"
                />
                <img
                  src={MEDIA_ASSETS.poster.src}
                  alt={MEDIA_ASSETS.poster.alt}
                  referrerPolicy="no-referrer"
                  className="h-36 w-24 border border-[var(--border-strong)] object-cover shadow-md"
                />
              </motion.div>
            </div>

            <div className="relative mt-14 grid gap-10 md:grid-cols-4">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: EASE_CINEMA }}
                style={{ transformOrigin: 'left center' }}
                className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px bg-[var(--border-strong)] md:block"
              />
              {JOURNEY_STEPS.map((step, i) => (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.14, ease: EASE_CINEMA }}
                  className="relative"
                >
                  <div className="mb-6 flex h-14 items-center">
                    <span className="inline-flex h-4 w-4 rounded-full bg-[var(--accent)] ring-8 ring-[var(--canvas)]" />
                  </div>
                  <p className="font-mono text-4xl font-semibold tabular-nums text-[var(--ink)] sm:text-5xl">
                    {step.year}
                  </p>
                  <p className="mt-3 font-display text-2xl font-semibold text-[var(--accent)] sm:text-[1.9rem]">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-xl text-[var(--muted)] sm:text-[1.75rem]">{step.sub}</p>
                </motion.div>
              ))}
            </div>
          </div>
        );

      /* 03: Literature vs Cinema */
      case 2:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <h2 className="text-center font-display text-4xl font-semibold leading-tight text-[var(--ink)] sm:text-6xl">
              Chuyển thể là <span className="italic text-[var(--accent)]">diễn giải lại</span>
            </h2>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
              {[
                {
                  label: '332 trang sách',
                  title: 'Văn học',
                  color: 'text-[var(--accent-secondary)]',
                  image: MEDIA_ASSETS.bookCover.src,
                  imageAlt: MEDIA_ASSETS.bookCover.alt,
                  imgClass: 'h-44 w-full object-contain bg-[var(--surface)]',
                  words: ['Con chữ và nội tâm', 'Thư từ và nhật ký', 'Người đọc tự tưởng tượng'],
                },
                {
                  label: '124 phút phim',
                  title: 'Điện ảnh',
                  color: 'text-[var(--accent)]',
                  image: MEDIA_ASSETS.riverNight.src,
                  imageAlt: MEDIA_ASSETS.riverNight.alt,
                  imgClass: 'h-44 w-full object-cover object-center',
                  words: ['Hình ảnh và âm thanh', 'Bản giao hưởng cuối phim', 'Cảm xúc đến ngay tức thời'],
                },
              ].map((side, i) => (
                <motion.div
                  key={side.title}
                  initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: EASE_CINEMA }}
                  className="flex flex-col border-t border-[var(--border-strong)] pt-5"
                >
                  <div className="mb-5 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                    <img
                      src={side.image}
                      alt={side.imageAlt}
                      referrerPolicy="no-referrer"
                      className={side.imgClass}
                    />
                  </div>
                  <span className={`font-mono text-base ${side.color}`}>{side.label}</span>
                  <h3 className="mt-1 font-display text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
                    {side.title}
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {side.words.map((w, j) => (
                      <motion.li
                        key={w}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + j * 0.08, ease: EASE_CINEMA }}
                        className="border-b border-[var(--border)] pb-2.5 text-2xl text-[var(--ink-secondary)] sm:text-[1.75rem]"
                      >
                        {w}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <AdaptationDiagram />
          </div>
        );

      /* 04: Chu Lai Quote */
      case 3:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_CINEMA }}
                className="flex flex-col items-start gap-5 lg:col-span-5"
              >
                <div className="grid w-full grid-cols-2 gap-4">
                  <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)]">
                    <img
                      src={MEDIA_ASSETS.chuLaiClassic.src}
                      alt={MEDIA_ASSETS.chuLaiClassic.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-top"
                    />
                  </div>
                  <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)]">
                    <img
                      src={MEDIA_ASSETS.bookCover.src}
                      alt={MEDIA_ASSETS.bookCover.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-center"
                    />
                  </div>
                </div>
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-5xl font-semibold tabular-nums text-[var(--accent)] sm:text-6xl">
                    <CountUpNumber target={380} />k
                  </p>
                  <p className="text-xl text-[var(--ink-secondary)] sm:text-[1.75rem]">
                    tấn bom trút xuống
                  </p>
                </div>
              </motion.div>

              <motion.figure
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: EASE_CINEMA }}
                className="border-y border-[var(--border-strong)] py-10 lg:col-span-7"
              >
                <blockquote className="font-display text-3xl italic leading-[1.3] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
                  “Viết kiểu gì cũng không bao giờ có thể lột tả hết tinh thần Quảng Trị...”
                </blockquote>
                <figcaption className="mt-6 text-xl text-[var(--muted)] sm:text-2xl">
                  <strong className="text-[var(--ink)]">{QUOTES.chuLai.author}</strong>, tiểu thuyết
                  năm 2016
                </figcaption>
              </motion.figure>
            </div>
          </div>
        );

      /* 05: Film 2025 Big Stats */
      case 4:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-base uppercase tracking-widest text-[var(--accent)]">
                  Phim điện ảnh công chiếu 22/08/2025
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
                  Đạo diễn Đặng Thái Huyền
                </h2>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CINEMA }}
                className="grid grid-cols-12 gap-3 lg:col-span-6"
              >
                <div className="col-span-5 overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.director.src}
                    alt={MEDIA_ASSETS.director.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover object-top"
                  />
                </div>
                <div className="col-span-7 overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)]">
                  <img
                    src={MEDIA_ASSETS.setGroup.src}
                    alt={MEDIA_ASSETS.setGroup.alt}
                    referrerPolicy="no-referrer"
                    className="h-44 w-full object-cover object-center"
                  />
                </div>
              </motion.div>
            </div>

            <div className="mt-10 grid gap-8 border-t border-[var(--border)] pt-8 sm:grid-cols-3">
              {[
                { num: 50, suffix: ' ha', label: 'Phim trường Quảng Trị' },
                { num: 52, suffix: ' ngày', label: 'Quay trong 81 ngày' },
                { num: 124, suffix: ' phút', label: 'Thời lượng chiếu rạp' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.16 + i * 0.12, ease: EASE_CINEMA }}
                >
                  <p className="font-display text-6xl font-semibold tabular-nums text-[var(--accent)] sm:text-7xl lg:text-[4.6rem]">
                    <CountUpNumber target={stat.num} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 text-2xl font-medium leading-snug text-[var(--ink)] sm:text-[1.75rem]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        );

      /* 06: Character Spotlight */
      case 5:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <div className="mb-8 flex flex-wrap gap-2">
              {CHARACTERS.map((c, idx) => {
                const active = idx === charIdx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCharIdx(idx)}
                    className={`relative cursor-pointer px-4 py-2 text-base font-medium transition-colors sm:text-lg ${
                      active
                        ? 'text-[var(--accent-ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="char-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded bg-[var(--accent)]"
                      />
                    )}
                    <span className="relative z-10">{c.name}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeChar.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: EASE_CINEMA }}
                className="grid items-center gap-8 border-t border-[var(--border-strong)] pt-8 md:grid-cols-12"
              >
                <div className={activeChar.image ? 'md:col-span-8' : 'md:col-span-12'}>
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-display text-5xl font-semibold text-[var(--ink)] sm:text-6xl">
                      {activeChar.name}
                    </h3>
                    <p className="text-xl text-[var(--muted)] sm:text-2xl">{activeChar.actor}</p>
                  </div>

                  <div className="mt-8 grid gap-8 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-base font-semibold text-[var(--accent-secondary)]">
                        Tiểu thuyết năm 2016
                      </p>
                      <p className="mt-3 text-2xl leading-snug text-[var(--ink-secondary)] sm:text-[1.75rem]">
                        {activeShortChar.novel}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-base font-semibold text-[var(--accent)]">
                        Phim điện ảnh năm 2025
                      </p>
                      <p className="mt-3 text-2xl leading-snug text-[var(--ink)] sm:text-[1.75rem]">
                        {activeShortChar.film}
                      </p>
                    </div>
                  </div>
                </div>

                {activeChar.image && (
                  <figure className="md:col-span-4">
                    <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
                      <img
                        src={activeChar.image}
                        alt={activeChar.imageAlt ?? activeChar.name}
                        referrerPolicy="no-referrer"
                        className={`w-full object-cover ${
                          activeChar.imageAspect === 'landscape'
                            ? 'aspect-[4/3]'
                            : 'aspect-[3/4] max-h-[380px]'
                        } ${activeChar.imagePosition ?? 'object-top'}`}
                      />
                    </div>
                    {activeChar.imageCaption && (
                      <figcaption className="mt-2 text-xs text-[var(--muted)]">
                        {activeChar.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        );

      /* 07: 13-Point Comparative Framework (Content & Art) */
      case 6:
        return <FrameworkSlide />;

      /* 08: Four Key Differences */
      case 7:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
                  Bấm vào từng thẻ để soi rõ điểm thay đổi
                </p>
                <h2 className="mt-1 font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
                  Bốn khác biệt tiêu biểu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate(8)}
                className="cursor-pointer rounded border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-base font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                Sang bảng đủ 17 tiêu chí
              </button>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {SPOTLIGHT_DIFFS.map((diff, idx) => {
                const open = activeDiffId === diff.id;
                return (
                  <motion.button
                    key={diff.id}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: open ? 1 : 0.78, y: 0 }}
                    whileHover={{ opacity: 1, y: -2 }}
                    transition={{
                      duration: 0.36,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setActiveDiffId(diff.id)}
                    className={`cursor-pointer rounded-md border p-5 text-left transition-colors ${
                      open
                        ? 'border-[var(--accent)] bg-[var(--surface-elevated)] shadow-md'
                        : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs text-[var(--muted)] sm:text-sm">{diff.tag}</p>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold ${
                          open
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'bg-[var(--surface-elevated)] text-[var(--accent)]'
                        }`}
                      >
                        {diff.kind}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                      {diff.title}
                    </h3>

                    {/* Split contrast: Truyện ≠ Phim */}
                    <div className="mt-4 grid items-stretch gap-2.5 sm:grid-cols-[1fr_auto_1fr]">
                      <div className="border-l-2 border-[var(--accent-secondary)] bg-[var(--surface)] px-3.5 py-2.5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent-secondary)]">
                          Truyện 2016
                        </p>
                        <p className="mt-1 text-lg leading-snug text-[var(--ink-secondary)] sm:text-xl">
                          {diff.novel}
                        </p>
                      </div>

                      <div className="flex items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--canvas)] font-mono text-base font-bold text-[var(--accent)]"
                        >
                          ≠
                        </span>
                      </div>

                      <div className="border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2.5">
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                          Phim 2025
                        </p>
                        <p className="mt-1 text-lg font-semibold leading-snug text-[var(--ink)] sm:text-xl">
                          {diff.film}
                        </p>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base"
                        >
                          <strong className="text-[var(--accent)]">Ý nghĩa thay đổi. </strong>
                          {diff.impact}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        );

      /* 09: Full 17-Row Comparison Table Slide */
      case 8:
        return <ComparisonSlide />;

      /* 10: Symbolic Diptych */
      case 9:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <h2 className="text-center font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
              Hai biểu tượng chuyển mã
            </h2>

            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: EASE_CINEMA }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 grid h-48 w-full grid-cols-12 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <div className="col-span-5 overflow-hidden border-r border-[var(--border)]">
                    <img
                      src={MEDIA_ASSETS.cuongStanding.src}
                      alt={MEDIA_ASSETS.cuongStanding.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="col-span-7 flex items-center justify-center px-4">
                    <svg viewBox="0 0 240 90" className="h-24 w-full" aria-hidden="true">
                      {[20, 35, 50, 65, 80].map((y) => (
                        <line
                          key={y}
                          x1="6"
                          y1={y}
                          x2="234"
                          y2={y}
                          stroke="var(--border-strong)"
                          strokeWidth="1"
                        />
                      ))}
                      <motion.path
                        d="M10 55 Q48 12 88 55 T165 48 T230 30"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.3, ease: EASE_CINEMA }}
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  Thư thành bản giao hưởng
                </h3>
                <p className="mt-3 max-w-md text-xl leading-snug text-[var(--muted)] sm:text-[1.75rem]">
                  Dùng âm nhạc thay cho con chữ.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25, ease: EASE_CINEMA }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-6 grid h-48 w-full grid-cols-12 overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                  <div className="col-span-7 overflow-hidden border-r border-[var(--border)]">
                    <img
                      src={MEDIA_ASSETS.riverNight.src}
                      alt={MEDIA_ASSETS.riverNight.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="col-span-5 flex items-center justify-center px-3">
                    <svg viewBox="0 0 160 90" className="h-28 w-auto" aria-hidden="true">
                      <motion.path
                        d="M105 14 C56 8 44 42 82 46 C120 50 112 84 48 78"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: EASE_CINEMA }}
                      />
                    </svg>
                  </div>
                </div>
                <h3 className="font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  Chiếc khăn hình chữ S
                </h3>
                <p className="mt-3 max-w-md text-xl leading-snug text-[var(--muted)] sm:text-[1.75rem]">
                  Gợi nỗi đau đất nước chia cắt.
                </p>
              </motion.div>
            </div>
          </div>
        );

      /* 11: Box Office Stat */
      case 10:
        return (
          <div className="grid h-full min-h-[540px] items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col items-start text-left lg:col-span-7">
              <p className="font-mono text-base uppercase tracking-[0.18em] text-[var(--muted)]">
                Kỷ lục phòng vé Việt Nam năm 2025
              </p>
              <div className="mt-3 font-display text-8xl font-semibold tabular-nums tracking-tight text-[var(--accent)] leading-none sm:text-[8.5rem] lg:text-[9.5rem]">
                <CountUpNumber target={714} suffix=" tỷ" />
              </div>
              <p className="mt-5 text-2xl text-[var(--ink-secondary)] sm:text-[1.8rem]">
                Hơn 8,1 triệu vé · 15 ngày chạm 500 tỷ · 9.9 điểm MoMo
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-5 text-xl text-[var(--muted)] sm:text-2xl">
                <span>Bông Sen Vàng</span>
                <span aria-hidden="true">·</span>
                <span>Cánh diều vàng</span>
                <span aria-hidden="true">·</span>
                <span>Sáu giải Ngôi Sao Xanh</span>
                <span aria-hidden="true">·</span>
                <span>Sơ tuyển Oscar 98</span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_CINEMA }}
              className="space-y-3 lg:col-span-5"
            >
              <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
                <img
                  src={MEDIA_ASSETS.awardsBanner.src}
                  alt={MEDIA_ASSETS.awardsBanner.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
                <img
                  src={MEDIA_ASSETS.awardsLift.src}
                  alt={MEDIA_ASSETS.awardsLift.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        );

      /* 12: Balanced Debate */
      case 11:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <h2 className="font-display text-4xl font-semibold text-[var(--ink)] sm:text-6xl">
              Phản biện và trách nhiệm lịch sử
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <motion.blockquote
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_CINEMA }}
                className="border-t border-[var(--border-strong)] pt-6"
              >
                <p className="font-display text-2xl italic leading-snug text-[var(--ink)] sm:text-[1.95rem]">
                  {QUOTES.leBaDuong.text}
                </p>
                <footer className="mt-5 text-lg text-[var(--muted)] sm:text-xl">
                  <strong className="text-[var(--ink-secondary)]">{QUOTES.leBaDuong.author}</strong>,
                  cựu chiến binh Quảng Trị
                </footer>
              </motion.blockquote>

              <motion.blockquote
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: EASE_CINEMA }}
                className="border-t border-[var(--border-strong)] pt-6"
              >
                <p className="font-display text-2xl italic leading-snug text-[var(--ink)] sm:text-[1.95rem]">
                  “Cảnh lính VNCH đốt tù binh là không đúng... Thực tế thì họ cũng là người Việt,
                  sống nhân văn.”
                </p>
                <footer className="mt-5 text-lg text-[var(--muted)] sm:text-xl">
                  <strong className="text-[var(--ink-secondary)]">
                    {QUOTES.trinhHoaBinh.author}
                  </strong>
                  , cựu chiến binh
                </footer>
              </motion.blockquote>
            </div>
          </div>
        );

      /* 13: Mini-Quiz Stage */
      case 12:
        return (
          <div className="flex h-full min-h-[540px] flex-col justify-center">
            <MiniQuizStage />
          </div>
        );

      /* 14: Closing */
      case 13:
      default:
        return (
          <div className="flex h-full min-h-[540px] flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_CINEMA }}
              className="mb-8 w-full max-w-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] shadow-md"
            >
              <img
                src={MEDIA_ASSETS.squadLaugh.src}
                alt={MEDIA_ASSETS.squadLaugh.alt}
                referrerPolicy="no-referrer"
                className="aspect-[16/8] w-full object-cover object-center"
              />
            </motion.div>

            <h2 className="max-w-4xl font-display text-5xl font-semibold leading-tight text-[var(--ink)] sm:text-6xl">
              Văn học và điện ảnh không đối lập mà{' '}
              <span className="italic text-[var(--accent)]">bổ sung</span> cho nhau.
            </h2>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-2xl text-[var(--ink-secondary)] sm:text-[1.75rem]">
              <span>Đọc nguyên tác</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span>Tôn trọng lịch sử</span>
              <span className="text-[var(--border-strong)]" aria-hidden="true">
                ·
              </span>
              <span>Tiếp nhận có phê phán</span>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onSwitchToReport}
                className="cursor-pointer rounded-md bg-[var(--accent)] px-7 py-3.5 text-lg font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                Mở báo cáo chi tiết
              </button>
              <button
                type="button"
                onClick={() => navigate(0)}
                className="cursor-pointer rounded-md border border-[var(--border-strong)] px-7 py-3.5 text-lg font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
              >
                Về trang bìa
              </button>
            </div>

            <p className="mt-7 text-base text-[var(--muted)] sm:text-lg">
              Xin cảm ơn cô và cả lớp đã lắng nghe · {groupInfo.team}, lớp {groupInfo.className},{' '}
              {groupInfo.school}
            </p>
          </div>
        );
    }
  };

  return (
    <main className="mx-auto max-w-[1380px] px-4 pb-24 pt-5 sm:px-6 md:px-8">
      <div className="relative overflow-hidden border border-[var(--border)] bg-[var(--canvas)] shadow-[var(--shadow-subtle)]">
        {(activeSlide === 0 || activeSlide === 7 || activeSlide === 11) && (
          <img
            src={MEDIA_ASSETS.battleArch.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.11] grayscale-[30%]"
          />
        )}
        <AtmosphereCanvas theme={theme} intensity={activeSlide === 0 ? 'hero' : 'subtle'} />

        <div aria-hidden="true" className="cinema-spotlight" />
        <div aria-hidden="true" className="cinema-vignette absolute inset-0" />
        <div aria-hidden="true" className="film-grain absolute inset-0" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              activeSlide === 0 || activeSlide === 10
                ? 'radial-gradient(circle at 50% 42%, var(--accent-soft), transparent 62%)'
                : 'radial-gradient(circle at 85% 15%, var(--accent-soft), transparent 48%)',
          }}
        />

        {/* Top cinematic progress rail */}
        <div className="absolute inset-x-0 top-0 z-20 h-[3px] bg-[var(--border)]">
          <motion.div
            className="h-full origin-left bg-[var(--accent)]"
            animate={{ scaleX: (activeSlide + 1) / total }}
            transition={{ type: 'spring', stiffness: 180, damping: 26 }}
          />
        </div>

        {/* Subtle directional cinema sheen wipe on slide change */}
        <motion.div
          key={`sweep-${activeSlide}`}
          aria-hidden="true"
          initial={{ x: direction > 0 ? '-105%' : '105%', opacity: 0.4 }}
          animate={{ x: direction > 0 ? '110%' : '-110%', opacity: 0 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 left-0 z-[15] w-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--accent-soft) 50%, transparent 100%)',
          }}
        />

        <button
          type="button"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
          className="absolute right-4 top-4 z-20 cursor-pointer rounded p-2 text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
        >
          {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
        </button>

        <div className="stage-3d relative z-10 min-h-[calc(100vh-225px)] px-6 py-10 sm:px-12 lg:px-20 lg:py-14">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={activeSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              aria-live="polite"
              className="h-full will-change-transform"
            >
              {renderSlide()}
            </motion.section>
          </AnimatePresence>
        </div>
      </div>

      {/* Presenter Speaker Notes */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="mt-4 border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs text-[var(--accent)]">
                Lời dẫn trang {String(activeSlide + 1).padStart(2, '0')} ({meta.shortTitle})
              </p>
              <span className="text-xs text-[var(--muted)]">
                Dùng phím mũi tên trái, phải để chuyển trang và phím N để ẩn hoặc hiện lời dẫn
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {meta.speakerNote}
            </p>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Bottom Dock */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-5 py-3 md:px-8">
          <button
            type="button"
            onClick={() => navigate(activeSlide - 1)}
            disabled={activeSlide === 0}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Trước</span>
          </button>

          <div className="flex items-center gap-3 overflow-x-auto">
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSlide}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="hidden shrink-0 font-mono text-xs font-semibold tabular-nums text-[var(--accent)] sm:inline-block"
              >
                {String(activeSlide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </motion.span>
            </AnimatePresence>

            <div className="flex items-center gap-1.5">
              {SLIDES_META.map((s) => (
                <button
                  key={s.sectionId}
                  type="button"
                  aria-label={`Chuyển đến trang ${s.index + 1}, ${s.shortTitle}`}
                  onClick={() => navigate(s.index)}
                  className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                    s.index === activeSlide
                      ? 'w-7 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--muted)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(activeSlide + 1)}
            disabled={activeSlide === total - 1}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span>Tiếp</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Slide Overview Grid Modal */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
            onClick={onCloseOverview}
            role="dialog"
            aria-modal="true"
            aria-label="Tổng quan 14 trang thuyết trình"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="max-h-[85vh] w-full max-w-4xl overflow-y-auto border border-[var(--border-strong)] bg-[var(--canvas)] p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                    Tổng quan 14 trang thuyết trình
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Chọn một trang bất kỳ để chuyển nhanh.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCloseOverview}
                  aria-label="Đóng"
                  className="cursor-pointer rounded p-1.5 text-[var(--muted)] hover:bg-[var(--surface)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                {SLIDES_META.map((s) => {
                  const isCurrent = s.index === activeSlide;
                  return (
                    <button
                      key={s.sectionId}
                      type="button"
                      onClick={() => {
                        navigate(s.index);
                        onCloseOverview();
                      }}
                      className={`cursor-pointer border p-4 text-left transition-colors ${
                        isCurrent
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                          {String(s.index + 1).padStart(2, '0')}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--accent)]">
                            <ArrowLeft className="h-3 w-3" /> Đang mở
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm font-semibold text-[var(--ink)]">{s.shortTitle}</p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
