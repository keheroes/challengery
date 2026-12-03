import { useNavigate } from 'react-router-dom';
import { useChallengeProgress, useRestartChallenge, useStartChallenge } from '@/features/challenges/api/queries';
import type { ChallengeDetail } from "@/features/challenges/types/challenge";
import { runHref } from '@/features/challenges/utils/challenge-paths';
import { ChallengeFrequencyBadge } from '@/features/challenges/components/ChallengeFrequencyBadge';
import { ChallengeStepContent } from '@/features/challenges/components/ChallengeStepContent';

export function ChallengeDetailPreview({ challenge }: { challenge: ChallengeDetail }) {
  const navigate = useNavigate();
  const { data: item } = useChallengeProgress(challenge.id);
  const start = useStartChallenge();
  const restart = useRestartChallenge();

  const step = item?.completedSteps;
  const finished = step !== undefined && step >= challenge.stepsCount;
  const inProgress = step !== undefined && !finished;

  const go = async () => {
    if (finished) await restart.mutateAsync(challenge.id);
    else await start.mutateAsync(challenge.id);
    navigate(runHref(challenge.audience, challenge.id));
  };

  return (
    <article className="rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-rose-100">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">{challenge.title}</h1>
        <ChallengeFrequencyBadge frequency={challenge.frequency} />
      </div>
      <p className="mb-4 text-slate-600">{challenge.description}</p>
      <ol className="mb-6 list-decimal space-y-3 pl-5">
        {challenge.steps.map((s, i) => (
          <li key={i} className={step !== undefined && i < step ? 'text-slate-400 line-through' : ''}>
            {s.title ? (
              <details>
                <summary className="cursor-pointer font-medium">{s.title}</summary>
                <div className="mt-2">
                  <ChallengeStepContent step={s} showTitle={false} compact />
                </div>
              </details>
            ) : (
              <ChallengeStepContent step={s} compact />
            )}
          </li>
        ))}
      </ol>
      <button
        onClick={go}
        className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
      >
        {finished ? 'Zopakovat výzvu' : inProgress ? 'Pokračovat' : 'Začít výzvu'}
      </button>
    </article>
  );
}
