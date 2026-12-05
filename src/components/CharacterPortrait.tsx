import { RefreshCw, Sparkles } from 'lucide-react';
import type { FantasyClass } from '../data/fantasyData';
import { CartoonAvatarPortrait } from './CartoonAvatarPortrait';

interface CharacterPortraitProps {
  charClass: FantasyClass;
  characterName: string;
  ancestry: string;
  portraitSeed: number;
  onGeneratePortrait: () => void;
  onRegeneratePortrait: () => void;
}

export function CharacterPortrait({
  charClass,
  characterName,
  ancestry,
  portraitSeed,
  onGeneratePortrait,
  onRegeneratePortrait,
}: CharacterPortraitProps) {
  return (
    <div className="space-y-3.5">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#B6863E]/40 bg-[#1A1410] p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.5)]">
        {/* Brass Corner Brackets */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-2 left-2 z-10 h-4 w-4 text-[#D9A752]/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M2 12V2h10" />
          <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute top-2 right-2 z-10 h-4 w-4 text-[#D9A752]/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2h10v10" />
          <circle cx="18.5" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute bottom-2 left-2 z-10 h-4 w-4 text-[#D9A752]/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M2 12v10h10" />
          <circle cx="5.5" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-2 bottom-2 z-10 h-4 w-4 text-[#D9A752]/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M22 12v10H12" />
          <circle cx="18.5" cy="18.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>

        <div className="relative h-full w-full overflow-hidden rounded-lg border border-[#B6863E]/25">
          <CartoonAvatarPortrait
            name={characterName}
            classId={charClass.id}
            ancestry={ancestry}
            seed={portraitSeed}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A89678]">
        <span>
          Portrait Study · {charClass.name} · Variant #{portraitSeed}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={onGeneratePortrait}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#C99238]/55 bg-[#2A1F14] px-3.5 py-2 text-xs font-semibold text-[#F4DDA9] transition-colors duration-150 hover:border-[#E3AE52]/75 hover:bg-[#342618] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#E3AE52]" aria-hidden="true" />
          <span>Generate Portrait</span>
        </button>

        <button
          type="button"
          onClick={onRegeneratePortrait}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#B6863E]/30 bg-[#1A1410] px-3.5 py-2 text-xs font-medium text-[#EFE2C8] transition-colors duration-150 hover:border-[#B6863E]/60 hover:bg-[#221A14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#C5B293]" aria-hidden="true" />
          <span>Regenerate Portrait</span>
        </button>
      </div>
    </div>
  );
}
