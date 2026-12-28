import {
  BookOpen,
  Clock,
  Grid,
  MessageSquareText,
  Pause,
  Play,
  Presentation,
  Printer,
  RotateCcw,
  Upload,
  Users,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  FONT_OPTIONS,
  THEME_OPTIONS,
  type FontPairId,
  type ThemeId,
  type ViewMode,
} from '../data/reportData';

interface HeaderAndToolbarProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  fontPair: FontPairId;
  onFontChange: (font: FontPairId) => void;
  customFonts: { family: string; label: string }[];
  activeCustomFont: string;
  onSelectCustomFont: (family: string) => void;
  onUploadFonts: (files: FileList) => void;
  activeSlide: number;
  totalSlides: number;
  onJumpToSection: (slideIndex: number, sectionId: string) => void;
  onOpenOverview: () => void;
  showNotes: boolean;
  onToggleNotes: () => void;
  onOpenGroupModal: () => void;
  onPrintPdf: () => void;
  readProgress: number;
}

const NAV_LINKS = [
  { label: 'Hành trình', slideIndex: 1, sectionId: 'sec-journey' },
  { label: 'Nhân vật', slideIndex: 5, sectionId: 'sec-characters' },
  { label: 'Đối chiếu', slideIndex: 6, sectionId: 'sec-framework' },
  { label: 'Tác động', slideIndex: 10, sectionId: 'sec-impact' },
  { label: 'Mini-Quiz', slideIndex: 12, sectionId: 'sec-quiz' },
];

export function HeaderAndToolbar({
  mode,
  onModeChange,
  theme,
  onThemeChange,
  fontPair,
  onFontChange,
  customFonts,
  activeCustomFont,
  onSelectCustomFont,
  onUploadFonts,
  activeSlide,
  totalSlides,
  onJumpToSection,
  onOpenOverview,
  showNotes,
  onToggleNotes,
  onOpenGroupModal,
  onPrintPdf,
  readProgress,
}: HeaderAndToolbarProps) {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const fontInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="no-print sticky top-0 z-40">
      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className="border-b border-[var(--border)] backdrop-blur-md"
        style={{ backgroundColor: 'var(--header-bg)' }}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-5 py-3.5 md:px-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onJumpToSection(0, 'sec-cover')}
            className="font-display whitespace-nowrap shrink-0 cursor-pointer text-xl font-semibold tracking-tight text-[var(--ink)] transition-opacity hover:opacity-80"
          >
            Mưa Đỏ 2025
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--muted)]"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = mode === 'present' && activeSlide === link.slideIndex;
              return (
                <button
                  key={link.sectionId}
                  type="button"
                  onClick={() => onJumpToSection(link.slideIndex, link.sectionId)}
                  className={`relative cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[var(--ink)] ${
                    isCurrent ? 'text-[var(--ink)]' : ''
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[var(--accent)] transition-opacity ${
                      isCurrent ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onPrintPdf}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>In / Xuất PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Utility Toolbar below the header */}
      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2 md:px-8">
          {/* Left: Mode Toggle + Group Info */}
          <div className="flex items-center gap-3 overflow-x-auto">
            <div
              role="group"
              aria-label="Chuyển chế độ hiển thị"
              className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--canvas)] p-0.5"
            >
              <button
                type="button"
                onClick={() => onModeChange('present')}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'present'
                    ? 'bg-[var(--ink)] text-[var(--canvas)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Thuyết trình</span>
              </button>
              <button
                type="button"
                onClick={() => onModeChange('report')}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-3 py-1.5 text-xs font-medium transition-colors ${
                  mode === 'report'
                    ? 'bg-[var(--ink)] text-[var(--canvas)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đọc báo cáo</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenGroupModal}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[var(--canvas)] hover:text-[var(--ink)]"
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Thông tin nhóm</span>
            </button>
          </div>

          {/* Center: 4-Theme Switcher */}
          <div
            role="group"
            aria-label="Chọn bảng màu giao diện"
            className="flex items-center gap-1 overflow-x-auto"
          >
            <span className="mr-1.5 hidden text-xs text-[var(--muted)] lg:inline whitespace-nowrap">
              Bảng màu:
            </span>
            {THEME_OPTIONS.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.description}
                  onClick={() => onThemeChange(item.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-2.5 py-1 text-xs transition-colors ${
                    active
                      ? 'border border-[var(--border-strong)] bg-[var(--canvas)] font-semibold text-[var(--ink)]'
                      : 'border border-transparent text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span
                    className="inline-flex h-3 w-3 shrink-0 overflow-hidden rounded-full border border-black/15"
                    aria-hidden="true"
                  >
                    <span className="h-full w-1/2" style={{ backgroundColor: item.swatches[0] }} />
                    <span className="h-full w-1/2" style={{ backgroundColor: item.swatches[1] }} />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}

            <label className="ml-2 inline-flex shrink-0 items-center gap-1.5 border-l border-[var(--border)] pl-3 text-xs text-[var(--muted)]">
              <span className="hidden xl:inline whitespace-nowrap">Font</span>
              <select
                aria-label="Chọn cặp font chữ tiếng Việt"
                value={fontPair === 'custom' && activeCustomFont ? `custom:${activeCustomFont}` : fontPair}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val.startsWith('custom:')) {
                    onSelectCustomFont(val.slice('custom:'.length));
                  } else {
                    onFontChange(val as FontPairId);
                  }
                }}
                className="max-w-[180px] cursor-pointer rounded border border-[var(--border-strong)] bg-[var(--canvas)] px-2 py-1 text-xs font-medium text-[var(--ink)]"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
                {customFonts.length > 0 && (
                  <optgroup label="Font đã tải lên">
                    {customFonts.map((cf) => (
                      <option key={cf.family} value={`custom:${cf.family}`}>
                        {cf.label}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            </label>

            <input
              ref={fontInputRef}
              type="file"
              accept=".ttf,.otf,.woff,.woff2"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  onUploadFonts(e.target.files);
                }
                e.target.value = '';
              }}
            />
            <button
              type="button"
              title="Tải tệp font .ttf, .otf hoặc .woff2 từ máy tính (ví dụ AH-MinhTu, SVN-Rebahan, DVN-HaNoiPho, Campanile, OPTIRadiant)"
              onClick={() => fontInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap shrink-0 rounded border border-[var(--border-strong)] bg-[var(--canvas)] px-2 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
            >
              <Upload className="h-3 w-3" aria-hidden="true" />
              <span className="hidden lg:inline">Tải font</span>
            </button>
          </div>

          {/* Right: Presentation Tools (or reading progress note) */}
          {mode === 'present' ? (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--canvas)] px-2 py-1 text-xs font-mono tabular-nums text-[var(--ink-secondary)]">
                <Clock className="h-3 w-3 text-[var(--muted)]" aria-hidden="true" />
                <span>{formatTime(elapsed)}</span>
                <button
                  type="button"
                  aria-label={running ? 'Tạm dừng đồng hồ' : 'Bắt đầu bấm giờ'}
                  onClick={() => setRunning((r) => !r)}
                  className="ml-1 cursor-pointer rounded p-0.5 text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                </button>
                <button
                  type="button"
                  aria-label="Đặt lại đồng hồ"
                  onClick={() => {
                    setRunning(false);
                    setElapsed(0);
                  }}
                  className="cursor-pointer rounded p-0.5 text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleNotes}
                className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  showNotes
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--muted)] hover:bg-[var(--canvas)] hover:text-[var(--ink)]'
                }`}
              >
                <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lời dẫn</span>
              </button>

              <button
                type="button"
                onClick={onOpenOverview}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded px-2.5 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors hover:bg-[var(--canvas)] hover:text-[var(--ink)]"
              >
                <Grid className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">
                  {String(activeSlide + 1).padStart(2, '0')}/{String(totalSlides).padStart(2, '0')}
                </span>
              </button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono tabular-nums text-[var(--muted)]">
              <span>Tiến độ đọc</span>
              <span className="font-semibold text-[var(--ink)]">{Math.round(readProgress)}%</span>
            </div>
          )}
        </div>

        {/* Hairline Progress Bar */}
        <div className="h-[2px] w-full bg-[var(--border)]">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{
              width:
                mode === 'present'
                  ? `${((activeSlide + 1) / totalSlides) * 100}%`
                  : `${Math.min(100, Math.max(0, readProgress))}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
