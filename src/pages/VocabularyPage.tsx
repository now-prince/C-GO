import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { VOCABULARY_WORDS } from '../data/vocabulary';
import { FlashcardDeck } from '../components/FlashcardDeck';

type VocabTab = 'all' | 'high-frequency' | 'flashcards';

export function VocabularyPage() {
  const [activeTab, setActiveTab] = useState<VocabTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const normalized = searchQuery.trim().toLowerCase();

  const filteredWords = useMemo(() => {
    if (!normalized) return VOCABULARY_WORDS;
    return VOCABULARY_WORDS.filter(
      (item) =>
        item.word.toLowerCase().includes(normalized) ||
        item.meaning.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const highFrequencyWords = useMemo(
    () => VOCABULARY_WORDS.filter((item) => item.isHighFrequency),
    []
  );

  return (
    <div className="space-y-6">
      <nav aria-label="Breadcrumb" className="text-xs text-[#9BA3AB]">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-[#F5F6F7]">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/english" className="hover:text-[#F5F6F7]">
              Communicative English
            </Link>
          </li>
          <li>/</li>
          <li className="text-[#F5F6F7]">Vocabulary</li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-[#F5F6F7]">
          Vocabulary
        </h1>
        <p className="text-sm text-[#9BA3AB]">
          Prescribed vocabulary from The Written Word and Making Connections
          (Unit 1 &amp; Unit 2) — {VOCABULARY_WORDS.length} words.
        </p>
      </header>

      {/* Subsection Tabs */}
      <div
        className="flex flex-wrap gap-2 border-b border-white/10 pb-4"
        role="tablist"
        aria-label="Vocabulary subsections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all'}
          onClick={() => setActiveTab('all')}
          className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            activeTab === 'all'
              ? 'bg-[#B5F36A] text-[#0B0D0F]'
              : 'border border-white/10 bg-[#14181C] text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
          }`}
        >
          Complete Collection ({VOCABULARY_WORDS.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'high-frequency'}
          onClick={() => setActiveTab('high-frequency')}
          className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            activeTab === 'high-frequency'
              ? 'bg-[#B5F36A] text-[#0B0D0F]'
              : 'border border-white/10 bg-[#14181C] text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
          }`}
        >
          High-Frequency Words ({highFrequencyWords.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'flashcards'}
          onClick={() => setActiveTab('flashcards')}
          className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
            activeTab === 'flashcards'
              ? 'bg-[#B5F36A] text-[#0B0D0F]'
              : 'border border-white/10 bg-[#14181C] text-[#9BA3AB] hover:bg-[#1B2025] hover:text-[#F5F6F7]'
          }`}
        >
          Flashcards
        </button>
      </div>

      {/* A. Complete Vocabulary Collection */}
      {activeTab === 'all' && (
        <section className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9BA3AB]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter vocabulary by word or meaning..."
              className="w-full rounded-md border border-white/10 bg-[#14181C] py-2.5 pr-3 pl-9 text-sm text-[#F5F6F7] placeholder-[#9BA3AB]/60 focus:border-[#B5F36A]/50 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {filteredWords.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-white/10 bg-[#14181C] p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="text-base font-bold text-[#F5F6F7]">
                    {item.word}
                  </h2>
                  <span className="text-[11px] text-[#9BA3AB]">
                    {item.source}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#F5F6F7]/90">
                  <span className="font-medium text-[#9BA3AB]">Meaning: </span>
                  {item.meaning}
                </p>
                <p className="mt-2 rounded bg-[#0B0D0F]/60 px-3 py-2 text-xs leading-relaxed text-[#F5F6F7]/90">
                  <span className="font-semibold text-[#B5F36A]">
                    Remember:{' '}
                  </span>
                  {item.analogy}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* B. High-Frequency Words */}
      {activeTab === 'high-frequency' && (
        <section className="space-y-4">
          <p className="text-xs text-[#9BA3AB]">
            Prioritised revision list based on repetition in the prescribed
            readings and appearance in past university papers.
          </p>
          <div className="divide-y divide-white/10 overflow-hidden rounded-lg border border-white/10 bg-[#14181C]">
            {highFrequencyWords.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="font-semibold text-[#B5F36A]">
                  {item.word}
                </span>
                <span className="text-sm text-[#F5F6F7]/90">
                  {item.meaning}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* C. Interactive Vocabulary Flashcards */}
      {activeTab === 'flashcards' && (
        <section className="pt-2">
          <FlashcardDeck words={VOCABULARY_WORDS} />
        </section>
      )}
    </div>
  );
}

