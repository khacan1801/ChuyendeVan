import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { GroupInfo } from '../data/reportData';

interface GroupInfoModalProps {
  open: boolean;
  value: GroupInfo;
  onClose: () => void;
  onSave: (next: GroupInfo) => void;
}

export function GroupInfoModal({ open, value, onClose, onSave }: GroupInfoModalProps) {
  const [draft, setDraft] = useState<GroupInfo>(value);

  useEffect(() => {
    if (open) setDraft(value);
  }, [open, value]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="group-info-title"
    >
      <div
        className="w-full max-w-lg border border-[var(--border-strong)] bg-[var(--canvas)] p-6 shadow-[var(--shadow-subtle)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 id="group-info-title" className="font-display text-2xl font-semibold text-[var(--ink)]">
              Thông tin nhóm thực hiện
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Nội dung sẽ hiển thị ở trang bìa và bản in PDF (tự lưu trên trình duyệt này).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="cursor-pointer rounded p-1 text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-xs font-medium text-[var(--ink-secondary)] sm:col-span-1">
              Tổ thực hiện
              <input
                type="text"
                value={draft.team}
                onChange={(e) => setDraft({ ...draft, team: e.target.value })}
                placeholder="Tổ 4"
                className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
              />
            </label>
            <label className="block text-xs font-medium text-[var(--ink-secondary)] sm:col-span-1">
              Lớp
              <input
                type="text"
                value={draft.className}
                onChange={(e) => setDraft({ ...draft, className: e.target.value })}
                className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
              />
            </label>
            <label className="block text-xs font-medium text-[var(--ink-secondary)] sm:col-span-1">
              Năm học
              <input
                type="text"
                value={draft.schoolYear}
                onChange={(e) => setDraft({ ...draft, schoolYear: e.target.value })}
                className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-[var(--ink-secondary)]">
            Trường
            <input
              type="text"
              value={draft.school}
              onChange={(e) => setDraft({ ...draft, school: e.target.value })}
              className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
            />
          </label>

          <label className="block text-xs font-medium text-[var(--ink-secondary)]">
            Thành viên trong tổ
            <textarea
              rows={2}
              value={draft.members}
              onChange={(e) => setDraft({ ...draft, members: e.target.value })}
              placeholder="Ví dụ Nguyễn Văn A, Trần Thị B, Lê Minh C..."
              className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
            />
          </label>

          <label className="block text-xs font-medium text-[var(--ink-secondary)]">
            Giáo viên hướng dẫn
            <input
              type="text"
              value={draft.teacher}
              onChange={(e) => setDraft({ ...draft, teacher: e.target.value })}
              placeholder="Cô / Thầy..."
              className="mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--ink)]"
            />
          </label>

          <div className="flex items-center justify-end gap-3 border-t border-[var(--border)] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface)]"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] hover:opacity-90"
            >
              Lưu thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
