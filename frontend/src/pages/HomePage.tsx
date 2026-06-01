import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { BookGrid, BookGridSkeleton } from '@/components/book/BookGrid';
import { useFeaturedBooks } from '@/hooks/useBooks';
import { useAuth } from '@/context/AuthContext';
import { MOODS, TROPES } from '@/constants';
import type { Mood, Trope } from '@/types';

export default function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { books, loading } = useFeaturedBooks();

  function goDiscover(trope?: Trope, mood?: Mood) {
    const params = new URLSearchParams();
    if (trope) params.set('trope', trope);
    if (mood)  params.set('mood', mood);
    navigate(`/discover?${params}`);
  }

  return (
    <div className="animate-fade-in">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-cream-100 to-purple-50 py-20 lg:py-28">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-rose-200/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-purple-200/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                            bg-rose-100 border border-rose-200 text-rose-700 text-sm font-medium mb-6">
              <Sparkles size={14} />
              Discover books by feeling, not just genre
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold
                           text-rose-900 leading-[1.1] mb-6">
              Your next romance,{' '}
              <em className="text-rose-600 not-italic">waiting on the shelf</em>
            </h1>

            <p className="text-lg text-rose-600 leading-relaxed mb-8 max-w-xl">
              Stop searching by genre. Browse by the tropes you love and moods you're in —
              find your perfect read in seconds.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => navigate('/discover')}>
                Browse Books <ArrowRight size={18} />
              </Button>
              {!isAuthenticated && (
                <Button size="lg" variant="outline" onClick={() => navigate('/register')}>
                  Create Free Account
                </Button>
              )}
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8 mt-10">
              {[
                { n: '20+', l: 'Books catalogued' },
                { n: '7',   l: 'Tropes to explore' },
                { n: '5',   l: 'Moods to browse' },
              ].map(({ n, l }) => (
                <div key={l}>
                  <p className="font-display text-3xl font-semibold text-rose-600">{n}</p>
                  <p className="text-sm text-rose-500 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Browse by Mood ────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="What's your mood?"
            subtitle="Pick a feeling and discover books that match"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {MOODS.map((m) => (
              <button
                key={m.key}
                onClick={() => goDiscover(undefined, m.key)}
                className="group flex flex-col items-center text-center p-6 rounded-2xl
                           border-2 border-transparent transition-all duration-300
                           hover:shadow-card-hover hover:-translate-y-1"
                style={{ background: m.color }}
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {m.icon}
                </span>
                <p className="font-semibold text-sm" style={{ color: m.textColor }}>
                  {m.label}
                </p>
                <p className="text-xs mt-1 opacity-70" style={{ color: m.textColor }}>
                  {m.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse by Trope ───────────────────────────────────── */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Explore by Trope"
            subtitle="Find the story patterns you can't get enough of"
            action={{ label: 'View all', onClick: () => navigate('/discover') }}
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {TROPES.map((t) => (
              <button
                key={t.key}
                onClick={() => goDiscover(t.key)}
                className="group flex flex-col items-center text-center p-4 rounded-xl
                           bg-white border border-mauve-200 transition-all duration-300
                           hover:border-rose-600 hover:shadow-card-hover hover:-translate-y-1"
              >
                <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                  {t.icon}
                </span>
                <p className="font-semibold text-xs text-rose-800 leading-tight">{t.label}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trending Books ────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Trending Now 🔥"
            subtitle="Most loved by readers this week"
            action={{ label: 'View all books', onClick: () => navigate('/discover') }}
          />
          {loading ? (
            <BookGridSkeleton count={8} />
          ) : (
            <BookGrid books={books.slice(0, 8)} />
          )}
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────── */}
      {!isAuthenticated && (
        <section className="py-16 bg-gradient-to-r from-rose-600 to-rose-800">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-display text-4xl font-semibold text-white mb-4">
              Ready to build your shelf?
            </h2>
            <p className="text-rose-200 mb-8 text-lg">
              Create a free account to save books, track your reading, and discover your reading personality.
            </p>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-rose-700"
              onClick={() => navigate('/register')}
            >
              Get Started — It's Free
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

function SectionHeader({
  title, subtitle, action,
}: {
  title: string;
  subtitle: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex items-end justify-between mb-8 gap-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-rose-900">{title}</h2>
        <p className="text-rose-500 mt-1">{subtitle}</p>
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="flex items-center gap-1 text-sm font-medium text-rose-600
                     hover:text-rose-800 transition-colors whitespace-nowrap"
        >
          {action.label} <ArrowRight size={14} />
        </button>
      )}
    </div>
  );
}
