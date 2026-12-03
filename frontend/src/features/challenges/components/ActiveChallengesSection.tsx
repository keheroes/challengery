import { Link } from 'react-router-dom';
import { describeAvailability, getNextStepAvailableAt } from '@/features/challenges/utils/pacing';
import type { ActiveChallenge } from '@/features/challenges/utils/progress';
import { ChallengeActionsMenu } from '@/features/challenges/components/ChallengeActionsMenu';
import {ChallengeFrequencyBadge} from "@/features/challenges/components/ChallengeFrequencyBadge";
import {runHref} from "@/features/challenges/utils/challenge-paths";
import {useState} from "react";


function stepsLeftLabel(left: number): string {
  if (left === 1) return 'zbývá 1 krok';
  if (left >= 2 && left <= 4) return `zbývají ${left} kroky`;
  return `zbývá ${left} kroků`;
}

export function ActiveChallengesSection({ active }: { active: ActiveChallenge[] }) {
    const [createdAt] = useState(() => Date.now());

  if (active.length === 0) return null;

  return (
    <section className="mb-8">
      <h2 className="mb-3 text-lg font-bold">Rozpracované výzvy</h2>
      <div className="space-y-3">
        {active.map(({ challenge, progress }) => {
          const total = challenge.stepsCount;
          const done = progress.completedSteps;
          const percent = Math.round((done / total) * 100);

          const nextAt = progress.lastCompletedAt
            ? getNextStepAvailableAt(challenge.frequency, progress.lastCompletedAt)
            : null;
          const resting = done > 0 && nextAt !== null && nextAt.getTime() > createdAt;

          return (
            <div key={challenge.id} className="rounded-2xl bg-surface p-4 ring-2 ring-rose-100">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-semibold">{challenge.title}</div>
                  <ChallengeFrequencyBadge frequency={challenge.frequency} />
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Link
                    to={runHref(challenge.audience, challenge.id)}
                    className="rounded-xl bg-orange-500 px-4 py-2 font-semibold text-white hover:bg-orange-600"
                  >
                    {done === 0 ? 'Začít' : 'Pokračovat'}
                  </Link>
                  <ChallengeActionsMenu challengeId={challenge.id} completedSteps={done} />
                </div>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3">
                <div
                  className="h-1 overflow-hidden rounded-full bg-slate-100"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={total}
                  aria-valuenow={done}
                  aria-label={`Postup výzvy ${challenge.title}`}
                >
                  <div
                    className="h-full rounded-full bg-orange-300 transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {done === 0
                    ? `Zatím nezačato · ${total} kroků`
                    : `Splněno ${done} z ${total} · ${stepsLeftLabel(total - done)}`}
                  {resting && nextAt && (
                    <span> · další krok {describeAvailability(challenge.frequency, nextAt)}</span>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
