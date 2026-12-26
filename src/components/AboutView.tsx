import { useState } from 'react';
import { ArrowLeft, BookOpen, ClipboardCheck } from 'lucide-react';
import { FOUNDER_IMAGE } from '../data/mockTests';

interface AboutViewProps {
  onBackHome: () => void;
  onOpenTests: () => void;
}

export function AboutView({ onBackHome, onOpenTests }: AboutViewProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <div className="space-y-5 px-4 pt-4 pb-28 animate-fade-slide">
      <div className="flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBackHome();
          }}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#F5C542]/28 bg-[#08122E] px-3 text-xs font-semibold text-[#FFE184] transition-colors hover:border-[#F5C542]/60"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </a>
      </div>

      <article className="gold-card rounded-2xl p-5 space-y-5">
        <div className="flex items-center gap-4">
          <div className="relative h-16 w-16 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#FFE184] via-[#F5C542] to-[#9B6E09]">
            {!avatarFailed ? (
              <img
                src={FOUNDER_IMAGE}
                alt="Debangshu Panda, Founder of Physitry"
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="h-full w-full rounded-full object-cover object-[50%_20%] bg-[#08122E]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0C1A42] text-lg font-bold text-[#F5C542]">
                DP
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h1 className="text-[24px] font-extrabold tracking-tight text-white leading-tight">
              About Physitry
            </h1>
            <p className="mt-1 text-[13.5px] font-semibold text-[#F5C542]">
              Founded by Debangshu Panda
            </p>
          </div>
        </div>

        <div className="h-px w-full bg-[#F5C542]/18" aria-hidden="true" />

        <div className="space-y-3 text-[13.5px] leading-relaxed text-[#D4E0FF]">
          <p>
            Physitry was created as a free NEET Physics and Chemistry learning app so every
            student can access clear, exam-focused preparation regardless of coaching fees or
            background.
          </p>
          <p>
            Built around the complete Class 11 and 12 syllabus, it brings structured lectures,
            crisp notes, formula sheets, previous year questions, and timed mock tests together in
            one distraction-free place.
          </p>
          <p>
            The mission is simple: help NEET aspirants understand concepts deeply, practice
            consistently, and walk into exam day with confidence.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#F5C542] px-3 text-xs font-bold text-[#050B1F] transition-colors hover:bg-[#FFE184]"
          >
            <BookOpen className="h-4 w-4" />
            <span>Explore Syllabus</span>
          </button>
          <button
            type="button"
            onClick={onOpenTests}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#F5C542]/35 bg-[#08122E] px-3 text-xs font-bold text-[#FFE184] transition-colors hover:border-[#F5C542]/65"
          >
            <ClipboardCheck className="h-4 w-4" />
            <span>Take Mock Tests</span>
          </button>
        </div>
      </article>
    </div>
  );
}
