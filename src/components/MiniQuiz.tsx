import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/reportData';

interface MiniQuizProps {
  compact?: boolean;
}

export function MiniQuiz({ compact = false }: MiniQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showAllExplanations, setShowAllExplanations] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalCount = QUIZ_QUESTIONS.length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);
  const finished = answeredCount === totalCount;

  const handleSelect = (questionId: string, optionIdx: number) => {
    setAnswers((prev) => {
      if (prev[questionId] !== undefined) return prev;
      return { ...prev, [questionId]: optionIdx };
    });
  };

  const handleReset = () => {
    setAnswers({});
    setShowAllExplanations(false);
  };

  const getSummaryMessage = () => {
    const ratio = correctCount / totalCount;
    if (ratio === 1) return 'Xuất sắc! Nhóm và lớp nắm rất chắc toàn bộ báo cáo.';
    if (ratio >= 0.75) return 'Rất tốt! Hầu hết chi tiết chuyển thể cốt lõi đều chính xác.';
    if (ratio >= 0.5) return 'Khá tốt! Xem lại phần giải thích để nhớ kỹ các khác biệt trọng tâm.';
    return 'Hãy đọc lại phần đối chiếu giữa tiểu thuyết và phim rồi thử làm lại.';
  };

  return (
    <div className="space-y-6">
      {/* Summary Score Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border)] py-4">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <div className="text-sm text-[var(--muted)]">
            Đã trả lời:{' '}
            <span className="font-mono font-semibold tabular-nums text-[var(--ink)]">
              {answeredCount}/{totalCount}
            </span>
          </div>
          <div className="text-sm text-[var(--muted)]">
            Điểm số:{' '}
            <span className="font-mono font-semibold tabular-nums text-[var(--accent)]">
              {correctCount}/{totalCount}
            </span>
          </div>
          {finished && (
            <span className="text-sm font-medium text-[var(--ink-secondary)]">
              ({getSummaryMessage()})
            </span>
          )}
        </div>

        <div className="no-print flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllExplanations((v) => !v)}
            className="cursor-pointer rounded border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            {showAllExplanations ? 'Ẩn đáp án' : 'Hiện đáp án'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Làm lại</span>
          </button>
        </div>
      </div>

      {/* Question Grid */}
      <div className={`grid gap-5 ${compact ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
        {QUIZ_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const reveal = isAnswered || showAllExplanations;

          return (
            <article
              key={q.id}
              className="print-avoid-break flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                  <span className="font-mono tabular-nums">
                    Câu {String(qIdx + 1).padStart(2, '0')}
                  </span>
                  <span>Tham chiếu: {q.sectionRef}</span>
                </div>
                <h3 className="font-sans text-[15px] font-semibold leading-snug text-[var(--ink)]">
                  {q.question}
                </h3>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isCorrect = optIdx === q.correctIndex;
                    const isPicked = picked === optIdx;

                    let stateClasses =
                      'border-[var(--border)] bg-[var(--canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]';
                    let statusIcon = null;

                    if (reveal) {
                      if (isCorrect) {
                        stateClasses =
                          'border-[var(--success)] bg-[var(--success-soft)] text-[var(--ink)] font-medium';
                        statusIcon = (
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[var(--success)]"
                            aria-label="Đáp án đúng"
                          />
                        );
                      } else if (isPicked && !isCorrect) {
                        stateClasses =
                          'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--ink)]';
                        statusIcon = (
                          <XCircle
                            className="h-4 w-4 shrink-0 text-[var(--danger)]"
                            aria-label="Chưa chính xác"
                          />
                        );
                      } else {
                        stateClasses =
                          'border-[var(--border)] bg-[var(--canvas)] text-[var(--muted)] opacity-75';
                      }
                    }

                    const letter = String.fromCharCode(65 + optIdx);

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`flex w-full items-start justify-between gap-3 rounded border px-3.5 py-2.5 text-left text-sm transition-colors ${
                          isAnswered ? 'cursor-default' : 'cursor-pointer'
                        } ${stateClasses}`}
                      >
                        <span className="leading-snug">
                          <span className="mr-2 font-mono text-xs font-semibold text-[var(--muted)]">
                            {letter}.
                          </span>
                          {opt}
                        </span>
                        {statusIcon}
                      </button>
                    );
                  })}
                </div>
              </div>

              {reveal && (
                <div className="mt-4 border-t border-[var(--border)] pt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--ink)]">Giải thích. </span>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
