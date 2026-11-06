import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import type { VocabularyWord } from '../types/syllabus';

interface FlashcardDeckProps {
  words: VocabularyWord[];
}

export function FlashcardDeck({ words }: FlashcardDeckProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');

  if (words.length === 0) return null;

  const current = words[index];
  const isFirst = index === 0;
  const isLast = index === words.length - 1;

  const goNext = () => {
    if (isLast) return;
    setFlipped(false);
    setSlideDir('next');
    setIndex((prev) => prev + 1);
  };

  const goPrev = () => {
    if (isFirst) return;
    setFlipped(false);
    setSlideDir('prev');
    setIndex((prev) => prev - 1);
  };

  const restart = () => {
    setFlipped(false);
    setSlideDir('prev');
    setIndex(0);
  };

  return (
    <div className="mx-auto max-w-lg space-y-5">
      {/* Position Counter */}
      <div className="flex items-center justify-between text-xs text-[#9BA3AB]">
        <span className="font-mono">
          Card {index + 1} of {words.length}
        </span>
        <span>Tap card to flip</span>
      </div>

      {/* 3D Playing-Card Deck Container */}
      <div
        key={`${current.id}-${slideDir}`}
        className="perspective-[1200px]"
      >
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-pressed={flipped}
          aria-label={`Flashcard ${index + 1} of ${words.length}: ${current.word}. ${
            flipped ? 'Showing meaning and analogy' : 'Tap to reveal meaning'
          }`}
          className="relative block h-72 w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5F36A] sm:h-80"
        >
          <div
            className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] motion-reduce:transition-none ${
              flipped ? '[transform:rotateY(180deg)]' : ''
            }`}
          >
            {/* Front Face: Word */}
            <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#14181C] p-6 shadow-xl [backface-visibility:hidden]">
              <div className="flex items-center justify-between font-mono text-xs text-[#9BA3AB]">
                <span>
                  {index + 1} / {words.length}
                </span>
                <span className="rounded border border-white/10 bg-[#1B2025] px-2 py-0.5 text-[10px]">
                  {current.source}
                </span>
              </div>

              <div className="my-auto text-center">
                <div className="text-3xl font-bold tracking-tight text-[#F5F6F7] sm:text-4xl">
                  {current.word}
                </div>
                <div className="mt-3 text-xs text-[#9BA3AB]">
                  Tap to reveal meaning
                </div>
              </div>

              <div className="text-right font-mono text-xs text-[#B5F36A]/70">
                FRONT
              </div>
            </div>

            {/* Back Face: Meaning + Analogy */}
            <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#B5F36A]/35 bg-[#1B2025] p-6 shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <div className="flex items-center justify-between font-mono text-xs text-[#B5F36A]">
                <span>{current.word}</span>
                <span>
                  {index + 1} / {words.length}
                </span>
              </div>

              <div className="my-auto space-y-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9BA3AB]">
                    Meaning
                  </div>
                  <p className="mt-1 text-base font-medium leading-relaxed text-[#F5F6F7] sm:text-lg">
                    {current.meaning}
                  </p>
                </div>

                <div className="rounded-lg border border-[#B5F36A]/25 bg-[#0B0D0F]/70 p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B5F36A]">
                    Remember
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#F5F6F7]/90">
                    {current.analogy}
                  </p>
                </div>
              </div>

              <div className="text-right font-mono text-xs text-[#9BA3AB]">
                Tap to flip back
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Final Card Completion Notice */}
      {isLast && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-[#B5F36A]/30 bg-[#B5F36A]/10 px-4 py-3 text-sm">
          <div className="flex items-center gap-2 text-[#B5F36A]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span className="font-medium">
              Deck complete — you reached the final card.
            </span>
          </div>
          <button
            type="button"
            onClick={restart}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#B5F36A]/40 bg-[#0B0D0F] px-3 py-1.5 text-xs font-medium text-[#B5F36A] hover:bg-[#14181C]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Start Over</span>
          </button>
        </div>
      )}

      {/* Previous / Next Touch Controls */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={goPrev}
          disabled={isFirst}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/10 bg-[#14181C] px-4 py-2.5 text-sm font-medium text-[#F5F6F7] transition-colors hover:bg-[#1B2025] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={isLast}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#B5F36A] px-4 py-2.5 text-sm font-semibold text-[#0B0D0F] transition-colors hover:bg-[#a5e658] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

