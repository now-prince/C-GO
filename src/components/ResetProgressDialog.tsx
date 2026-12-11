import { AlertTriangle, X } from 'lucide-react';

interface ResetProgressDialogProps {
  isOpen: boolean;
  completedCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ResetProgressDialog({
  isOpen,
  completedCount,
  onConfirm,
  onCancel,
}: ResetProgressDialogProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
    >
      <div className="w-full max-w-md rounded-xl border border-[#8B9CFF]/20 bg-[#121A2B] p-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h2
              id="reset-dialog-title"
              className="text-base font-semibold text-[#F3F6FF]"
            >
              Reset learning progress?
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md p-1 text-[#A7B3CC] hover:bg-[#19243A] hover:text-[#F3F6FF]"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#A7B3CC]">
          This will clear your local completion status for{' '}
          <span className="font-medium text-[#F3F6FF]">
            {completedCount} {completedCount === 1 ? 'topic' : 'topics'}
          </span>
          . This action cannot be undone.
        </p>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-white/10 bg-[#19243A] px-3.5 py-2 text-sm font-medium text-[#F3F6FF] hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-md bg-red-500/90 px-3.5 py-2 text-sm font-medium text-white hover:bg-red-500"
          >
            Reset Progress
          </button>
        </div>
      </div>
    </div>
  );
}
