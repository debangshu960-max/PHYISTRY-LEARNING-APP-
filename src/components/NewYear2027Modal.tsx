import { Sparkles, X } from 'lucide-react';

interface NewYear2027ModalProps {
  onClose: () => void;
  onStartTests: () => void;
}

export function NewYear2027Modal({ onClose, onStartTests }: NewYear2027ModalProps) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#030714]/82 px-5 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ny-2027-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[360px] overflow-hidden rounded-3xl border border-[#F5C542]/50 bg-gradient-to-br from-[#172357] via-[#0B1536] to-[#060D24] p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close New Year message"
          className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-[#C7D4F5] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F5C542]/45 bg-[#F5C542]/15 text-[#F5C542] shadow-[0_8px_24px_rgba(245,197,66,0.24)]">
          <Sparkles className="h-7 w-7" />
        </div>

        <p className="mt-4 text-[10.5px] font-bold tracking-[0.16em] text-[#C4B5FD]">
          PHYSITRY SPECIAL WISH
        </p>
        <h2
          id="ny-2027-title"
          className="mt-1 text-[24px] font-extrabold tracking-tight text-[#FFE184]"
        >
          Happy New Year 2027!
        </h2>

        <p className="mt-3 text-[12.5px] leading-relaxed text-[#D6E0FF]">
          May 2027 bring sharp focus, zero backlogs, and your dream medical or engineering seat.
          Keep revising and practicing every single day!
        </p>

        <p className="mt-3 text-[11px] font-semibold text-[#F5C542]">
          — Debangshu Panda · Founder of Physitry
        </p>

        <div className="mt-5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onStartTests}
            className="h-11 flex-1 rounded-xl bg-[#F5C542] text-xs font-extrabold text-[#050B1F] shadow-[0_6px_18px_rgba(245,197,66,0.3)] transition-all hover:bg-[#FFE184] active:scale-[0.98]"
          >
            Start Practicing
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl border border-[#F5C542]/30 px-4 text-xs font-semibold text-[#FFE184] hover:bg-white/5"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
