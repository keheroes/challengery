import { useState } from 'react';
import { FREQUENCY_LABELS, type ChallengeFrequency, type ChallengeSummary } from "@/features/challenges/types/challenge";
import { ChallengeCard } from '@/features/challenges/components/ChallengeCard';

type Filter = ChallengeFrequency | 'all';
const OPTIONS: Filter[] = ['all', 'instant', 'daily', 'weekly'];

export function ChallengeList({
  challenges,
  completedIds,
}: {
  challenges: ChallengeSummary[];
  completedIds: Set<string>;
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = filter === 'all' ? challenges : challenges.filter((c) => c.frequency === filter);

  return (
    <section>
      <div className="mb-3 flex flex-wrap gap-2">
        {OPTIONS.map((o) => (
          <button
            key={o}
            onClick={() => setFilter(o)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium ${
              filter === o ? 'bg-orange-500 text-white' : 'bg-surface text-slate-600 ring-1 ring-rose-200'
            }`}
          >
            {o === 'all' ? 'Vše' : FREQUENCY_LABELS[o]}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {visible.map((c) => (
          <ChallengeCard key={c.id} challenge={c} done={completedIds.has(c.id)} />
        ))}
      </div>
    </section>
  );
}
