import { MOODS, TROPES } from '@/constants';
import { cn } from '@/utils';
import type { Mood, Trope } from '@/types';

interface FilterBarProps {
  selectedTrope?: Trope;
  selectedMood?: Mood;
  onTropeChange: (trope: Trope | undefined) => void;
  onMoodChange: (mood: Mood | undefined) => void;
}

export function FilterBar({
  selectedTrope, selectedMood, onTropeChange, onMoodChange,
}: FilterBarProps) {
  return (
    <div className="bg-white border border-mauve-200 rounded-xl p-4 space-y-4">
      {/* Tropes */}
      <div>
        <p className="text-xs font-semibold text-rose-400 uppercase tracking-widest mb-2">
          Trope
        </p>
        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="All"
            active={!selectedTrope}
            onClick={() => onTropeChange(undefined)}
          />
          {TROPES.map((t) => (
            <FilterChip
              key={t.key}
              label={`${t.icon} ${t.label}`}
              active={selectedTrope === t.key}
              onClick={() => onTropeChange(selectedTrope === t.key ? undefined : t.key)}
            />
          ))}
        </div>
      </div>

      {/* Moods */}
      <div>
        <p className="text-xs font-semibold text-rose-400 uppercase tracking-widest mb-2">
          Mood
        </p>
        <div className="flex flex-wrap gap-2">
          <FilterChip
            label="All"
            active={!selectedMood}
            onClick={() => onMoodChange(undefined)}
          />
          {MOODS.map((m) => (
            <FilterChip
              key={m.key}
              label={`${m.icon} ${m.label}`}
              active={selectedMood === m.key}
              onClick={() => onMoodChange(selectedMood === m.key ? undefined : m.key)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterChip({
  label, active, onClick,
}: {
  label: string; active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3 py-1.5 rounded-full text-sm font-medium border transition-all duration-200',
        active
          ? 'bg-rose-600 border-rose-600 text-white'
          : 'border-mauve-200 text-rose-700 hover:border-mauve-600 bg-white',
      )}
    >
      {label}
    </button>
  );
}
