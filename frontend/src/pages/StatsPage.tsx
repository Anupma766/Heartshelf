import { useNavigate } from 'react-router-dom';
import { useReadingStats } from '@/hooks/useBooks';
import { MOODS, SHELF_CATEGORIES, TROPES } from '@/constants';
import { Button } from '@/components/ui/Button';
import { EmptyState, Spinner } from '@/components/ui/FormElements';
import { ArrowRight } from 'lucide-react';

export default function StatsPage() {
  const navigate = useNavigate();
  const { stats, loading } = useReadingStats();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!stats || stats.totalSaved === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <EmptyState
          icon="📊"
          title="No stats yet"
          description="Start adding books to your shelf to see your reading insights here."
          action={
            <Button onClick={() => navigate('/discover')}>
              Discover Books <ArrowRight size={16} />
            </Button>
          }
        />
      </div>
    );
  }

  const maxTropeCount = Math.max(...Object.values(stats.booksByTrope), 1);

  return (
    <div className="min-h-screen bg-cream-50 animate-fade-in">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <h1 className="font-display text-4xl font-semibold text-rose-900 mb-2">
            Reading Stats
          </h1>
          <p className="text-rose-500">Your personal reading insights at a glance</p>
        </div>

        {/* Top stat cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: '📚', num: stats.totalSaved,       label: 'Books Saved'       },
            { icon: '✅', num: stats.totalFinished,    label: 'Books Finished'    },
            { icon: '📖', num: stats.currentlyReading, label: 'Currently Reading' },
            { icon: '❤️', num: stats.favorites,        label: 'Favourites'        },
          ].map(({ icon, num, label }) => (
            <div
              key={label}
              className="bg-white border border-mauve-200 rounded-xl p-5 text-center
                         hover:shadow-card transition-shadow"
            >
              <div className="text-3xl mb-2">{icon}</div>
              <div className="font-display text-4xl font-semibold text-rose-600">{num}</div>
              <div className="text-sm text-rose-400 mt-1">{label}</div>
            </div>
          ))}
        </div>

        {/* Favourite trope */}
        {stats.favoriteTropeDisplayName && (
          <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-100
                          rounded-xl p-6 mb-8 flex items-center gap-4">
            <span className="text-4xl">
              {TROPES.find((t) => t.label === stats.favoriteTropeDisplayName)?.icon ?? '📖'}
            </span>
            <div>
              <p className="text-sm text-rose-400 font-medium uppercase tracking-wider mb-1">
                Your Favourite Trope
              </p>
              <p className="font-display text-2xl font-semibold text-rose-700">
                {stats.favoriteTropeDisplayName}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trope breakdown */}
          {Object.keys(stats.booksByTrope).length > 0 && (
            <div className="bg-white border border-mauve-200 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-rose-900 mb-5">
                Trope Breakdown
              </h2>
              <div className="space-y-4">
                {Object.entries(stats.booksByTrope)
                  .sort(([, a], [, b]) => b - a)
                  .map(([tropeKey, count]) => {
                    const trope = TROPES.find((t) => t.key === tropeKey);
                    const pct = (count / maxTropeCount) * 100;
                    return (
                      <div key={tropeKey}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium text-rose-800">
                            {trope?.icon} {trope?.label ?? tropeKey}
                          </span>
                          <span className="text-sm font-semibold text-rose-600">{count}</span>
                        </div>
                        <div className="h-2 bg-rose-50 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-rose-500 to-rose-300
                                       transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Books by shelf */}
          {Object.keys(stats.booksByCategory).length > 0 && (
            <div className="bg-white border border-mauve-200 rounded-xl p-6">
              <h2 className="font-display text-xl font-semibold text-rose-900 mb-5">
                Books by Shelf
              </h2>
              <div className="space-y-3">
                {SHELF_CATEGORIES.map((cat) => {
                  const count = stats.booksByCategory[cat.key] ?? 0;
                  const total = stats.totalSaved || 1;
                  const pct = (count / total) * 100;
                  return (
                    <div key={cat.key} className="flex items-center gap-3">
                      <span className="text-xl w-7">{cat.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-rose-800">{cat.label}</span>
                          <span className="text-sm font-semibold text-rose-600">{count}</span>
                        </div>
                        <div className="h-2 bg-rose-50 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full bg-mauve-600 transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Mood insight */}
        <div className="mt-6 bg-white border border-mauve-200 rounded-xl p-6">
          <h2 className="font-display text-xl font-semibold text-rose-900 mb-5">
            Mood Distribution
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {MOODS.map((mood) => (
              <div
                key={mood.key}
                className="flex flex-col items-center p-4 rounded-xl text-center"
                style={{ background: mood.color }}
              >
                <span className="text-2xl mb-1">{mood.icon}</span>
                <span className="text-xs font-semibold" style={{ color: mood.textColor }}>
                  {mood.label}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-rose-400 mt-4 text-center">
            Per-mood reading breakdown coming soon as you read more books.
          </p>
        </div>
      </div>
    </div>
  );
}
