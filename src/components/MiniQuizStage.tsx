import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/reportData';

/**
 * Classroom projector-ready Mini-Quiz: one bold question per frame with
 * tactile answer buttons, animated explanation reveal, and final score screen.
 */
export function MiniQuizStage() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[step];
  const answered = picked !== null;

  const handleChoose = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step >= total - 1) {
      setFinished(true);
    } else {
      setStep((s) => s + 1);
      setPicked(null);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto flex max-w-2xl flex-col items-center py-8 text-center"
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="font-mono text-xs tracking-widest uppercase text-[var(--muted)]">
          Kết quả Mini-Quiz
        </p>
        <div className="mt-3 font-display text-7xl font-semibold tabular-nums text-[var(--accent)] sm:text-8xl">
          {score}/{total}
        </div>
        <p className="mt-4 text-lg text-[var(--ink-secondary)]">
          {pct === 100
            ? 'Xuất sắc! Cả lớp nắm rất chắc toàn bộ chuyên đề.'
            : pct >= 75
              ? 'Rất tốt! Hầu hết chi tiết chuyển thể cốt lõi đều chính xác.'
              : pct >= 50
                ? 'Khá tốt! Cả lớp có thể xem lại bảng đối chiếu để nhớ sâu hơn.'
                : 'Cảm ơn đã tham gia! Hãy đọc lại phần đối chiếu rồi thử làm lại.'}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Làm lại từ đầu</span>
        </button>
      </motion.div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col justify-center">
      {/* Progress Dots & Score */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {QUIZ_QUESTIONS.map((q, idx) => (
            <span
              key={q.id}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === step
                  ? 'w-10 bg-[var(--accent)]'
                  : idx < step
                    ? 'w-3.5 bg-[var(--ink-secondary)] opacity-60'
                    : 'w-3.5 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>
        <div className="font-mono text-base tabular-nums text-[var(--muted)] sm:text-lg">
          Câu <span className="font-semibold text-[var(--ink)]">{step + 1}</span>/{total} · Điểm{' '}
          <span className="font-semibold text-[var(--accent)]">{score}</span>
        </div>
      </div>

      {/* Question Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <h3 className="font-display text-3xl font-semibold leading-tight text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
            {current.question}
          </h3>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {current.options.map((opt, idx) => {
              const isCorrect = idx === current.correctIndex;
              const isPicked = picked === idx;
              const letter = String.fromCharCode(65 + idx);

              let cls =
                'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]';
              let icon = null;

              if (answered) {
                if (isCorrect) {
                  cls =
                    'border-[var(--success)] bg-[var(--success-soft)] text-[var(--ink)] font-medium';
                  icon = <CheckCircle2 className="h-7 w-7 shrink-0 text-[var(--success)]" />;
                } else if (isPicked) {
                  cls = 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--ink)]';
                  icon = <XCircle className="h-7 w-7 shrink-0 text-[var(--danger)]" />;
                } else {
                  cls =
                    'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] opacity-45';
                }
              }

              return (
                <motion.button
                  key={idx}
                  type="button"
                  disabled={answered}
                  whileHover={answered ? undefined : { y: -2 }}
                  whileTap={answered ? undefined : { scale: 0.99 }}
                  onClick={() => handleChoose(idx)}
                  className={`flex min-h-[96px] w-full items-center justify-between gap-4 rounded-md border px-6 py-5 text-left text-xl leading-snug transition-colors sm:text-2xl lg:text-[1.75rem] ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  } ${cls}`}
                >
                  <span className="flex items-baseline gap-3.5 leading-snug">
                    <span className="font-mono text-xl font-semibold text-[var(--accent)] sm:text-2xl">
                      {letter}.
                    </span>
                    <span>{opt}</span>
                  </span>
                  {icon}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--border)] pt-6"
              >
                <p className="max-w-3xl text-lg leading-relaxed text-[var(--ink-secondary)] sm:text-xl lg:text-[1.5rem]">
                  <span className="font-semibold text-[var(--ink)]">({current.sectionRef}) </span>
                  {current.explanation}
                </p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md bg-[var(--accent)] px-6 py-3.5 text-lg font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                >
                  <span>{step === total - 1 ? 'Xem điểm số' : 'Câu tiếp'}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
