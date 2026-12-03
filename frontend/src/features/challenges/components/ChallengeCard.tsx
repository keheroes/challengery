import { Link } from 'react-router-dom';
import type { ChallengeSummary } from "@/features/challenges/types/challenge";
import { challengeHref } from '@/features/challenges/utils/challenge-paths';
import { ChallengeFrequencyBadge } from '@/features/challenges/components/ChallengeFrequencyBadge';

export function ChallengeCard({ challenge, done }: { challenge: ChallengeSummary; done?: boolean }) {
  return (
    <Link
      to={challengeHref(challenge.audience, challenge.id)}
      className="block rounded-2xl bg-surface p-4 shadow-sm ring-1 ring-rose-100 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <h3 className="font-semibold">{challenge.title}</h3>
        <ChallengeFrequencyBadge frequency={challenge.frequency} />
      </div>
      <p className="text-sm text-slate-600">{challenge.description}</p>
      <p className="mt-2 text-xs text-slate-400">
        Kroků: {challenge.stepsCount}
        {done ? ' · ✅ splněno' : ''}
      </p>
    </Link>
  );
}
