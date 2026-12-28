import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { GroupInfoModal } from './components/GroupInfoModal';
import { HeaderAndToolbar } from './components/HeaderAndToolbar';
import { ReportView } from './components/ReportView';
import { SlideDeck } from './components/SlideDeck';
import {
  DEFAULT_GROUP_INFO,
  SLIDES_META,
  type FontPairId,
  type GroupInfo,
  type ThemeId,
  type ViewMode,
} from './data/reportData';

const STORAGE_KEYS = {
  theme: 'muado_theme_v1',
  font: 'muado_font_v2',
  mode: 'muado_mode_v1',
  group: 'muado_group_v2',
};

const VALID_FONTS: FontPairId[] = [
  'hanoipho',
  'radiant',
  'campanile',
  'minhtu',
  'rebahan',
  'cinema',
  'literary',
  'art',
  'epic',
];

function readStoredFont(): FontPairId {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.font) as FontPairId | null;
    if (val && VALID_FONTS.includes(val)) {
      return val;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'hanoipho';
}

function readStoredTheme(): ThemeId {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.theme);
    if (val === 'cinema' || val === 'archive' || val === 'slate' || val === 'academic') {
      return val;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return 'cinema';
}

function readStoredMode(): ViewMode {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.mode);
    if (val === 'present' || val === 'report') return val;
  } catch {
    // Ignore storage access errors
  }
  return 'present';
}

function readStoredGroup(): GroupInfo {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.group);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GroupInfo>;
      return {
        school: parsed.school ?? DEFAULT_GROUP_INFO.school,
        className: parsed.className ?? DEFAULT_GROUP_INFO.className,
        team: parsed.team ?? DEFAULT_GROUP_INFO.team,
        members: parsed.members ?? DEFAULT_GROUP_INFO.members,
        teacher: parsed.teacher ?? DEFAULT_GROUP_INFO.teacher,
        schoolYear: parsed.schoolYear ?? DEFAULT_GROUP_INFO.schoolYear,
      };
    }
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_GROUP_INFO;
}

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(readStoredTheme);
  const [fontPair, setFontPair] = useState<FontPairId>(readStoredFont);
  const [mode, setMode] = useState<ViewMode>(readStoredMode);
  const [activeSlide, setActiveSlide] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [groupInfo, setGroupInfo] = useState<GroupInfo>(readStoredGroup);
  const [readProgress, setReadProgress] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [customFonts, setCustomFonts] = useState<{ family: string; label: string }[]>([]);
  const [activeCustomFont, setActiveCustomFont] = useState('');

  // Sync theme token to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  // Sync font pairing token to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-font', fontPair);
    if (fontPair === 'custom' && activeCustomFont) {
      document.documentElement.style.setProperty('--font-custom-display', `"${activeCustomFont}"`);
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.font, fontPair);
    } catch {
      // Ignore storage access errors
    }
  }, [fontPair, activeCustomFont]);

  const handleUploadFonts = async (files: FileList) => {
    let lastFamily = '';
    const loaded: { family: string; label: string }[] = [];
    for (const file of Array.from(files)) {
      const cleanLabel = file.name.replace(/\.(ttf|otf|woff2?)$/i, '').trim() || 'Custom Font';
      const familyName = `UserFont_${cleanLabel.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
      try {
        const buffer = await file.arrayBuffer();
        const face = new FontFace(familyName, buffer);
        await face.load();
        document.fonts.add(face);
        loaded.push({ family: familyName, label: cleanLabel });
        lastFamily = familyName;
      } catch {
        // Ignore invalid or unreadable font file
      }
    }
    if (loaded.length > 0 && lastFamily) {
      setCustomFonts((prev) => {
        const existing = new Set(prev.map((p) => p.family));
        return [...prev, ...loaded.filter((item) => !existing.has(item.family))];
      });
      setActiveCustomFont(lastFamily);
      setFontPair('custom');
    }
  };

  // Persist mode selection
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mode, mode);
    } catch {
      // Ignore storage access errors
    }
  }, [mode]);

  // Track reading scroll progress in report mode
  useEffect(() => {
    if (mode !== 'report') return;
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress((window.scrollY / docHeight) * 100);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mode]);

  // Keyboard shortcuts for presentation mode
  useEffect(() => {
    if (mode !== 'present' || groupModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape') {
        setOverviewOpen(false);
        return;
      }
      if (overviewOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveSlide((s) => Math.min(SLIDES_META.length - 1, s + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveSlide((s) => Math.max(0, s - 1));
      } else if (e.key === 'n' || e.key === 'N') {
        setShowNotes((v) => !v);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, overviewOpen, groupModalOpen]);

  // Print listener to guarantee full report layout prints cleanly
  useEffect(() => {
    const beforePrint = () => setIsPrinting(true);
    const afterPrint = () => setIsPrinting(false);
    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, []);

  const handleSaveGroup = (next: GroupInfo) => {
    setGroupInfo(next);
    try {
      localStorage.setItem(STORAGE_KEYS.group, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleJumpToSection = useCallback(
    (slideIndex: number, sectionId: string) => {
      if (mode === 'present') {
        setActiveSlide(slideIndex);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [mode],
  );

  const handlePrintPdf = () => {
    setIsPrinting(true);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <HeaderAndToolbar
        mode={mode}
        onModeChange={(nextMode) => {
          setMode(nextMode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onThemeChange={setTheme}
        fontPair={fontPair}
        onFontChange={setFontPair}
        customFonts={customFonts}
        activeCustomFont={activeCustomFont}
        onSelectCustomFont={(family) => {
          setActiveCustomFont(family);
          setFontPair('custom');
        }}
        onUploadFonts={handleUploadFonts}
        activeSlide={activeSlide}
        totalSlides={SLIDES_META.length}
        onJumpToSection={handleJumpToSection}
        onOpenOverview={() => setOverviewOpen(true)}
        showNotes={showNotes}
        onToggleNotes={() => setShowNotes((v) => !v)}
        onOpenGroupModal={() => setGroupModalOpen(true)}
        onPrintPdf={handlePrintPdf}
        readProgress={readProgress}
      />

      {isPrinting || mode === 'report' ? (
        <ReportView
          groupInfo={groupInfo}
          onOpenGroupModal={() => setGroupModalOpen(true)}
          forcePrintLayout={isPrinting}
        />
      ) : (
        <SlideDeck
          activeSlide={activeSlide}
          onChangeSlide={(next) => {
            setActiveSlide(next);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          showNotes={showNotes}
          overviewOpen={overviewOpen}
          onCloseOverview={() => setOverviewOpen(false)}
          groupInfo={groupInfo}
          theme={theme}
          onOpenGroupModal={() => setGroupModalOpen(true)}
          onSwitchToReport={() => {
            setMode('report');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      <GroupInfoModal
        open={groupModalOpen}
        value={groupInfo}
        onClose={() => setGroupModalOpen(false)}
        onSave={handleSaveGroup}
      />
      </div>
    </MotionConfig>
  );
}
