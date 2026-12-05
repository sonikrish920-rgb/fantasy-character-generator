import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Dices,
  Flame,
  Heart,
  ScrollText,
  Swords,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CartoonAvatarPortrait } from './components/CartoonAvatarPortrait';
import { CharacterPortrait } from './components/CharacterPortrait';
import { ClassEmblem } from './components/ClassEmblem';
import {
  type CharacterClassId,
  FANTASY_CLASSES,
  formatModifier,
  type GeneratedCharacter,
  generateCharacterBackstory,
  generateFantasyCharacter,
} from './data/fantasyData';
import { playRollChime } from './utils/soundFx';

const DECK_STORAGE_KEY = 'chronicle_forge_deck_v1';

function normalizeCharacter(item: GeneratedCharacter): GeneratedCharacter {
  return {
    ...item,
    portraitSeed: typeof item.portraitSeed === 'number' ? item.portraitSeed : 1,
    health: typeof item.health === 'number' ? item.health : Math.max(60, (item.hp || 12) * 6),
    mana: typeof item.mana === 'number' ? item.mana : 50,
    strength: typeof item.strength === 'number' ? item.strength : item.stats?.str ?? 12,
  };
}

function loadInitialDeck(): GeneratedCharacter[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw =
      window.localStorage.getItem(DECK_STORAGE_KEY) ||
      window.localStorage.getItem('chronicle_forge_roster_v1');
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GeneratedCharacter[];
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeCharacter);
  } catch {
    return [];
  }
}

export default function App() {
  const [deck, setDeck] = useState<GeneratedCharacter[]>(() => loadInitialDeck());
  const usedNamesRef = useRef<Set<string>>(new Set(deck.map((c) => c.name)));
  const usedBackstoriesRef = useRef<Set<string>>(new Set(deck.map((c) => c.bio)));

  const [selectedClassFilter, setSelectedClassFilter] = useState<CharacterClassId | 'any'>('any');
  const [character, setCharacter] = useState<GeneratedCharacter>(() => {
    const initial = generateFantasyCharacter(
      usedNamesRef.current,
      'any',
      usedBackstoriesRef.current
    );
    usedNamesRef.current.add(initial.name);
    usedBackstoriesRef.current.add(initial.bio);
    return initial;
  });
  const [rollCount, setRollCount] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [cardTransitionKey, setCardTransitionKey] = useState<number>(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify(deck));
    } catch {
      // Ignore storage quota errors
    }
  }, [deck]);

  const handleGenerate = useCallback(
    (overrideClassId?: CharacterClassId | 'any') => {
      const targetClass = overrideClassId ?? selectedClassFilter;
      const next = generateFantasyCharacter(
        usedNamesRef.current,
        targetClass,
        usedBackstoriesRef.current
      );
      usedNamesRef.current.add(next.name);
      usedBackstoriesRef.current.add(next.bio);
      setCharacter(next);
      setRollCount((prev) => prev + 1);
      setCardTransitionKey((prev) => prev + 1);
      setCopied(false);
      playRollChime(soundEnabled);
    },
    [selectedClassFilter, soundEnabled]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.code === 'Space' && !e.repeat) {
        if (tag === 'button' || tag === 'a') return;
        e.preventDefault();
        handleGenerate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGenerate]);

  const isSavedInDeck = useMemo(
    () => deck.some((item) => item.id === character.id || item.name === character.name),
    [deck, character.id, character.name]
  );

  const handleSaveToDeck = () => {
    if (isSavedInDeck) return;
    setDeck((prev) => [character, ...prev]);
    playRollChime(soundEnabled);
  };

  const handleRemoveFromDeck = (id: string) => {
    setDeck((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearDeck = () => {
    setDeck([]);
  };

  const handleLoadFromDeck = (saved: GeneratedCharacter) => {
    setCharacter(normalizeCharacter(saved));
    setCardTransitionKey((prev) => prev + 1);
    setCopied(false);
    document.getElementById('player-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updatePortraitSeed = useCallback(
    (nextSeedFn: (currentSeed: number) => number) => {
      setCharacter((prev) => {
        const nextSeed = nextSeedFn(prev.portraitSeed);
        setDeck((prevDeck) =>
          prevDeck.map((entry) =>
            entry.id === prev.id ? { ...entry, portraitSeed: nextSeed } : entry
          )
        );
        return { ...prev, portraitSeed: nextSeed };
      });
      playRollChime(soundEnabled);
    },
    [soundEnabled]
  );

  const handleGeneratePortrait = useCallback(() => {
    updatePortraitSeed((current) =>
      current === 1 ? Math.floor(Math.random() * 890) + 10 : 1
    );
  }, [updatePortraitSeed]);

  const handleRegeneratePortrait = useCallback(() => {
    updatePortraitSeed((current) => current + 1);
  }, [updatePortraitSeed]);

  const handleGenerateBackstory = useCallback(() => {
    setCharacter((prev) => {
      const nextBio = generateCharacterBackstory(prev, usedBackstoriesRef.current);
      usedBackstoriesRef.current.add(nextBio);
      setDeck((prevDeck) =>
        prevDeck.map((entry) =>
          entry.id === prev.id ? { ...entry, bio: nextBio } : entry
        )
      );
      return { ...prev, bio: nextBio };
    });
    setCopied(false);
    playRollChime(soundEnabled);
  }, [soundEnabled]);

  const handleCopyCard = async () => {
    const lines = [
      `${character.name} — ${character.charClass.name} (Level ${character.level})`,
      `${character.ancestry} · ${character.homeland} · ${character.temperament}`,
      `Health: ${character.health} | Mana: ${character.mana} | Strength: ${character.strength}`,
      `STR ${character.stats.str} (${formatModifier(character.stats.str)}) | DEX ${character.stats.dex} (${formatModifier(character.stats.dex)}) | CON ${character.stats.con} (${formatModifier(character.stats.con)}) | INT ${character.stats.int} (${formatModifier(character.stats.int)}) | WIS ${character.stats.wis} (${formatModifier(character.stats.wis)}) | CHA ${character.stats.cha} (${formatModifier(character.stats.cha)})`,
      `Weapon: ${character.weapon}`,
      `Armor: ${character.armor}`,
      `Relic: ${character.relic}`,
      `Trait: ${character.trait}`,
      `Backstory: ${character.bio}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handlePickClassCard = (classId: CharacterClassId) => {
    setSelectedClassFilter(classId);
    handleGenerate(classId);
    document.getElementById('player-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="workbench-surface min-h-screen text-[#F4E6CC]">
      {/* Top Bar: strict 3-zone single-row contract */}
      <header className="sticky top-0 z-30 border-b border-[#B6863E]/25 bg-[#110D0A]/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#player-card"
            className="font-display text-lg font-bold tracking-wide text-[#F4E6CC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D19A3E]"
          >
            Chronicle Forge
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#B8A688]"
          >
            <a
              href="#player-card"
              className="hover:text-[#F4E6CC] transition-colors whitespace-nowrap shrink-0"
            >
              Player Card
            </a>
            <a
              href="#my-deck"
              className="hover:text-[#F4E6CC] transition-colors whitespace-nowrap shrink-0"
            >
              My Deck ({deck.length})
            </a>
            <a
              href="#classes"
              className="hover:text-[#F4E6CC] transition-colors whitespace-nowrap shrink-0"
            >
              Classes
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => handleGenerate()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E3AE52]/50 bg-[#C99238] px-4 py-2 text-sm font-semibold text-[#140E09] shadow-[inset_0_1px_0_rgba(255,244,214,0.35)] transition-colors duration-150 hover:bg-[#DBA448] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3AE52] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Dices className="h-4 w-4" aria-hidden="true" />
              <span>Generate Character</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 sm:py-10 space-y-14">
        {/* Workbench Filter & Audio Strip */}
        <div className="flex flex-col gap-4 border-b border-[#B6863E]/25 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A89678]">
            <span>Offline Fantasy Player Card</span>
            <span aria-hidden="true">·</span>
            <span>Unique Names Enabled</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[#CEBEA2]">{rollCount} Rolled</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="class-filter" className="text-xs font-medium text-[#A89678] whitespace-nowrap">
              Class Filter
            </label>
            <select
              id="class-filter"
              value={selectedClassFilter}
              onChange={(e) => setSelectedClassFilter(e.target.value as CharacterClassId | 'any')}
              className="min-h-[40px] rounded-lg border border-[#B6863E]/30 bg-[#1A1410] px-3 py-1.5 text-sm font-medium text-[#F4E6CC] transition-colors hover:border-[#B6863E]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] cursor-pointer"
            >
              <option value="any">Any Class (Random)</option>
              {FANTASY_CLASSES.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-pressed={soundEnabled}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#B6863E]/30 bg-[#1A1410] px-3.5 py-1.5 text-sm font-medium text-[#CEBEA2] transition-colors hover:border-[#B6863E]/55 hover:text-[#F4E6CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[#E3AE52]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4 text-[#A89678]" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
            </button>
          </div>
        </div>

        {/* Main Stage: Bordered Fantasy Player Card + Visible My Deck List */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Bordered Fantasy Player Card (Left 8 columns) */}
          <section
            id="player-card"
            aria-labelledby="character-name-heading"
            key={cardTransitionKey}
            className="lg:col-span-8"
          >
            {/* Outer Ornate Brass Player Card Frame */}
            <div className="relative rounded-2xl border-2 border-[#C99238]/65 bg-[#1B140E] p-2 shadow-[0_24px_56px_rgba(0,0,0,0.65)]">
              {/* Outer Brass Corner Ornaments */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-1.5 h-4 w-4 border-t-2 border-l-2 border-[#E3AE52]/80 rounded-tl-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-1.5 h-4 w-4 border-t-2 border-r-2 border-[#E3AE52]/80 rounded-tr-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-1.5 h-4 w-4 border-b-2 border-l-2 border-[#E3AE52]/80 rounded-bl-sm"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 bottom-1.5 h-4 w-4 border-r-2 border-b-2 border-[#E3AE52]/80 rounded-br-sm"
              />

              {/* Inner Etched Card Plate */}
              <div className="rounded-xl border border-[#B6863E]/35 bg-[#15100C] overflow-hidden">
                {/* Card Title Banner */}
                <div className="flex flex-col gap-3 border-b border-[#B6863E]/30 bg-[#1E1711] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#E3AE52]">
                      <span>Class: {character.charClass.name}</span>
                      <span aria-hidden="true" className="text-[#786852]">·</span>
                      <span className="text-[#E6D6B8]">{character.ancestry}</span>
                      <span aria-hidden="true" className="text-[#786852]">·</span>
                      <span className="text-[#B8A688]">{character.homeland}</span>
                    </div>
                    <h1
                      id="character-name-heading"
                      className="font-display text-3xl sm:text-4xl font-bold tracking-[0.02em] text-[#F7EAD1] [text-wrap:balance]"
                    >
                      {character.name}
                    </h1>
                  </div>

                  <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                    <div className="flex items-center gap-2 border border-[#B6863E]/35 bg-[#15100C] px-3.5 py-2 rounded-lg">
                      <ClassEmblem classId={character.charClass.id} className="h-4 w-4 text-[#E3AE52]" />
                      <span className="font-mono text-xs font-semibold text-[#F4E6CC]">
                        Level {character.level}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Interior Body */}
                <div className="grid grid-cols-1 divide-y md:grid-cols-12 md:divide-x md:divide-y-0 divide-[#B6863E]/25">
                  {/* Card Left Column: Portrait & Portrait Controls */}
                  <div className="p-6 md:col-span-5">
                    <CharacterPortrait
                      charClass={character.charClass}
                      characterName={character.name}
                      ancestry={character.ancestry}
                      portraitSeed={character.portraitSeed}
                      onGeneratePortrait={handleGeneratePortrait}
                      onRegeneratePortrait={handleRegeneratePortrait}
                    />
                  </div>

                  {/* Card Right Column: Health/Mana/Strength + Lore + Loadout */}
                  <div className="flex flex-col justify-between md:col-span-7 divide-y divide-[#B6863E]/25">
                    {/* Primary Numerical Card Stats: Health, Mana, Strength */}
                    <div className="grid grid-cols-3 divide-x divide-[#B6863E]/25 bg-[#19130E]">
                      <div className="p-4 sm:p-5">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#A89678]">
                          <Heart className="h-3.5 w-3.5 text-[#D96B52]" aria-hidden="true" />
                          <span>Health</span>
                        </div>
                        <div className="mt-1.5 font-mono text-2xl sm:text-[1.75rem] font-semibold text-[#F7EAD1]">
                          {character.health}
                        </div>
                      </div>

                      <div className="p-4 sm:p-5">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#A89678]">
                          <Flame className="h-3.5 w-3.5 text-[#5FA8D3]" aria-hidden="true" />
                          <span>Mana</span>
                        </div>
                        <div className="mt-1.5 font-mono text-2xl sm:text-[1.75rem] font-semibold text-[#F7EAD1]">
                          {character.mana}
                        </div>
                      </div>

                      <div className="p-4 sm:p-5">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#A89678]">
                          <Swords className="h-3.5 w-3.5 text-[#E3AE52]" aria-hidden="true" />
                          <span>Strength</span>
                        </div>
                        <div className="mt-1.5 font-mono text-2xl sm:text-[1.75rem] font-semibold text-[#F7EAD1]">
                          {character.strength}
                        </div>
                      </div>
                    </div>

                    {/* Origin Story & Generate Backstory Button */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-sm font-semibold tracking-wide text-[#E3AE52]">
                          Origin Story
                        </h2>
                        <span className="text-xs text-[#A89678]">
                          {character.charClass.archetype}
                        </span>
                      </div>

                      <p className="text-[15px] leading-relaxed text-[#CEBEA2]">
                        {character.bio}
                      </p>

                      <div>
                        <button
                          type="button"
                          onClick={handleGenerateBackstory}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#C99238]/55 bg-[#2A1F14] px-4 py-2 text-xs font-semibold text-[#F4DDA9] transition-colors duration-150 hover:border-[#E3AE52]/75 hover:bg-[#342618] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <ScrollText className="h-3.5 w-3.5 text-[#E3AE52]" aria-hidden="true" />
                          <span>Generate Backstory</span>
                        </button>
                      </div>
                    </div>

                    {/* Equipment & Trait Details */}
                    <dl className="divide-y divide-[#B6863E]/15 text-sm">
                      <div className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="text-xs font-medium text-[#A89678]">Weapon</dt>
                        <dd className="font-medium text-[#F4E6CC] sm:col-span-2">{character.weapon}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="text-xs font-medium text-[#A89678]">Armor</dt>
                        <dd className="font-medium text-[#F4E6CC] sm:col-span-2">{character.armor}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="text-xs font-medium text-[#A89678]">Relic</dt>
                        <dd className="font-medium text-[#F4E6CC] sm:col-span-2">{character.relic}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="text-xs font-medium text-[#A89678]">Class Trait</dt>
                        <dd className="text-[#CEBEA2] sm:col-span-2">{character.trait}</dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 px-6 py-3 sm:grid-cols-3 sm:gap-3">
                        <dt className="text-xs font-medium text-[#A89678]">Temperament</dt>
                        <dd className="text-[#CEBEA2] sm:col-span-2">{character.temperament}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Card Footer Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B6863E]/30 bg-[#1E1711] px-6 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleGenerate()}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#E3AE52]/55 bg-[#C99238] px-5 py-2.5 text-sm font-semibold text-[#140E09] shadow-[inset_0_1px_0_rgba(255,244,214,0.35)] transition-all duration-150 hover:bg-[#DBA448] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3AE52] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Dices className="h-4 w-4" aria-hidden="true" />
                      <span>Generate Character</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveToDeck}
                      disabled={isSavedInDeck}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 ${
                        isSavedInDeck
                          ? 'border-emerald-500/35 bg-emerald-950/35 text-emerald-300 cursor-default'
                          : 'border-[#B6863E]/40 bg-[#15100C] text-[#F4E6CC] hover:border-[#E3AE52]/65 hover:bg-[#221A14] cursor-pointer'
                      }`}
                    >
                      {isSavedInDeck ? (
                        <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <BookmarkPlus className="h-4 w-4 text-[#E3AE52]" aria-hidden="true" />
                      )}
                      <span>{isSavedInDeck ? 'Saved to Deck' : 'Save to Deck'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCard}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#B6863E]/35 bg-[#15100C] px-4 py-2.5 text-sm font-medium text-[#CEBEA2] transition-colors duration-150 hover:border-[#B6863E]/65 hover:text-[#F4E6CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-[#C5B293]" aria-hidden="true" />
                    )}
                    <span>{copied ? 'Copied' : 'Copy Card'}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Visible "My Deck" List (Right 4 columns) */}
          <aside
            id="my-deck"
            aria-labelledby="my-deck-heading"
            className="lg:col-span-4 rounded-2xl border border-[#B6863E]/35 bg-[#18120D] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#B6863E]/25 bg-[#1E1711] px-5 py-4">
              <div>
                <h2 id="my-deck-heading" className="font-display text-lg font-semibold tracking-wide text-[#F7EAD1]">
                  My Deck
                </h2>
                <p className="text-xs text-[#A89678]">
                  {deck.length} {deck.length === 1 ? 'Saved Card' : 'Saved Cards'}
                </p>
              </div>
              {deck.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearDeck}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#B6863E]/30 bg-[#15100C] px-3 py-1.5 text-xs font-medium text-[#CEBEA2] transition-colors hover:border-red-400/45 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {deck.length === 0 ? (
              <div className="px-5 py-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#E6D6B8]">
                  My Deck is empty.
                </p>
                <p className="text-xs leading-relaxed text-[#A89678]">
                  Click &ldquo;Save to Deck&rdquo; on the player card to collect characters here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#B6863E]/20 max-h-[680px] overflow-y-auto">
                {deck.map((item) => {
                  const isSelected = item.id === character.id;
                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between gap-3 px-4 py-3.5 transition-colors ${
                        isSelected ? 'bg-[#231A12]' : 'hover:bg-[#1E1610]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadFromDeck(item)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] cursor-pointer"
                      >
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#B6863E]/40 bg-[#110D0A]">
                          <CartoonAvatarPortrait
                            name={item.name}
                            classId={item.charClass.id}
                            ancestry={item.ancestry}
                            seed={item.portraitSeed ?? 1}
                          />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <div className="truncate font-display text-sm font-semibold text-[#F7EAD1]">
                            {item.name}
                          </div>
                          <div className="text-xs font-medium text-[#E3AE52]">
                            {item.charClass.name} · {item.ancestry}
                          </div>
                          <div className="font-mono text-[11px] text-[#A89678]">
                            HP {item.health} · MP {item.mana} · STR {item.strength}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemoveFromDeck(item.id)}
                        aria-label={`Remove ${item.name} from My Deck`}
                        className="inline-flex min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-lg border border-[#B6863E]/25 bg-[#15100C] text-[#A89678] transition-colors hover:border-red-400/45 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </aside>
        </div>

        {/* Built-in Fantasy Classes Directory */}
        <section id="classes" aria-labelledby="classes-heading" className="space-y-5 border-t border-[#B6863E]/25 pt-10">
          <div>
            <h2 id="classes-heading" className="font-display text-2xl font-semibold tracking-wide text-[#F7EAD1]">
              Available Classes
            </h2>
            <p className="mt-1 text-sm text-[#A89678]">
              Select any class below to roll a new player card for that discipline.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FANTASY_CLASSES.map((cls) => {
              const isActive = character.charClass.id === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handlePickClassCard(cls.id)}
                  className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D19A3E] cursor-pointer ${
                    isActive
                      ? 'border-[#D19A3E]/65 bg-[#241B14]'
                      : 'border-[#B6863E]/25 bg-[#1A1410] hover:border-[#B6863E]/55 hover:bg-[#201812]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg font-semibold text-[#F7EAD1] group-hover:text-[#E3AE52] transition-colors">
                        {cls.name}
                      </span>
                      <ClassEmblem
                        classId={cls.id}
                        className={`h-5 w-5 ${isActive ? 'text-[#E3AE52]' : 'text-[#A89678]'}`}
                      />
                    </div>
                    <p className="text-xs font-medium text-[#A89678]">
                      {cls.archetype} · d{cls.hitDie} Hit Die
                    </p>
                    <p className="text-sm leading-relaxed text-[#CEBEA2]">
                      {cls.summary}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[#B6863E]/20 pt-3 text-xs font-medium text-[#E3AE52]">
                    Generate {cls.name}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-[#B6863E]/25">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-[#A89678] sm:flex-row sm:items-center sm:justify-between">
          <span>Chronicle Forge · Offline Fantasy Character Creator</span>
          <span>Press Space to generate a new player card</span>
        </div>
      </footer>
    </div>
  );
}
