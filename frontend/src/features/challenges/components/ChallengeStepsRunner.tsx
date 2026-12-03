import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { ChallengeDetail } from "@/features/challenges/types/challenge";
import { challengeHref, listHref } from '@/features/challenges/utils/challenge-paths';
import { describeAvailability, getNextStepAvailableAt } from '@/features/challenges/utils/pacing';
import { fireConfetti } from '@/utils/confetti';
import { ChallengeActionsMenu } from '@/features/challenges/components/ChallengeActionsMenu';
import { ChallengeStepContent } from '@/features/challenges/components/ChallengeStepContent';
import {useChallengeProgress, useCompleteStep, useRestartChallenge} from "@/features/challenges/api/queries";

const CLICK_GUARD_MS = 800;

export function ChallengeStepsRunner({ challenge }: { challenge: ChallengeDetail }) {
  const navigate = useNavigate();
  const { data: item } = useChallengeProgress(challenge.id);
  const completeStep = useCompleteStep();
  const restart = useRestartChallenge();
  const [guard, setGuard] = useState(false);
  const [continueAnyway, setContinueAnyway] = useState(false);
  const [createdAt] = useState(() => Date.now());

  const current = item?.completedSteps ?? 0;
  const completedAt = item?.lastCompletedAt ?? null;
  const total = challenge.stepsCount;
  const backToList = listHref(challenge.audience);
  const nextAt = completedAt ? getNextStepAvailableAt(challenge.frequency, completedAt) : null;
  const resting =
    !continueAnyway && current > 0 && current < total && nextAt !== null && nextAt.getTime() > createdAt;

  const menu = item ? (
    <ChallengeActionsMenu
      challengeId={challenge.id}
      completedSteps={current}
      placement="up"
      onEnded={() => navigate(backToList)}
    />
  ) : null;

  if (current >= total) {
    return (
      <div className="rounded-3xl bg-surface p-6 text-center ring-1 ring-rose-100">
        <p className="mb-4 text-lg font-semibold">🎉 Výzva je splněná!</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => restart.mutate(challenge.id)}
            className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
          >
            Zopakovat výzvu
          </button>
          <Link to={backToList} className="rounded-xl px-5 py-3 font-semibold text-slate-600 ring-1 ring-rose-200">
            Další výzvy
          </Link>
          {menu}
        </div>
      </div>
    );
  }

  if (resting && nextAt) {
    return (
      <div className="rounded-3xl bg-surface p-6 text-center shadow-sm ring-1 ring-rose-100">
        <p className="mb-1 text-lg font-semibold">✅ Krok {current} splněn!</p>
        <p className="mb-5 text-slate-600">
          Další krok se otevře {describeAvailability(challenge.frequency, nextAt)}. Užijte si zbytek dne 🌿
        </p>
        <div className="flex flex-col items-center gap-3">
          <Link to={backToList} className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600">
            Zpět na výzvy
          </Link>
          <div className="flex items-center gap-2">
            <button onClick={() => setContinueAnyway(true)} className="text-sm text-slate-400 underline">
              Pokračovat i tak
            </button>
            {menu}
          </div>
        </div>
      </div>
    );
  }

  const markDone = async () => {
    if (guard) return;
    setGuard(true);
    window.setTimeout(() => setGuard(false), CLICK_GUARD_MS);

    const next = current + 1;
    if (next >= total) {
      await completeStep.mutateAsync({ id: challenge.id, completedSteps: total });
      fireConfetti();
      // V sekci pro dospělé nepíšeme do notifikace název výzvy.
      toast.success(
        challenge.audience === 'adult'
          ? 'Výzva je hotová! 🎉'
          : `Výzva „${challenge.title}“ je hotová! 🎉`,
      );
      navigate(backToList);
      return;
    }
    await completeStep.mutateAsync({ id: challenge.id, completedSteps: next });
    setContinueAnyway(false);
  };

  return (
    <div className="rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-rose-100">
      <p className="mb-1 text-sm text-slate-400">
        Krok {current + 1} z {total}
      </p>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-rose-100">
        <div className="h-full bg-orange-400 transition-all" style={{ width: `${(current / total) * 100}%` }} />
      </div>
      <h2 className="mb-1 text-xl font-bold">{challenge.title}</h2>
      <div className="mb-6">
        <ChallengeStepContent step={challenge.steps[current]} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={markDone}
          disabled={guard}
          className="rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-white hover:bg-emerald-600 disabled:opacity-50"
        >
          Hotovo ✓
        </button>
        <Link
          to={challengeHref(challenge.audience, challenge.id)}
          className="rounded-xl px-5 py-3 font-semibold text-slate-600 ring-1 ring-rose-200"
        >
          Zobrazit všechny kroky
        </Link>
        <div className="ml-auto">{menu}</div>
      </div>
    </div>
  );
}
