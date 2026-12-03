import type { ReactNode } from 'react';
import { getErrorMessage } from '@/lib/api-error';
import type { ChallengeAudience } from "@/features/challenges/types/challenge";
import { getActiveChallenges, getCompletedIds } from '@/features/challenges/utils/progress';
import { ActiveChallengesSection } from '@/features/challenges/components/ActiveChallengesSection';
import { ChallengeList } from '@/features/challenges/components/ChallengeList';
import {useChallenges, useProgressList} from "@/features/challenges/api/queries";

export function ChallengesOverview({
  audience,
  intro,
}: {
  audience: ChallengeAudience;
  intro?: ReactNode;
}) {
  const challenges = useChallenges(audience);
  const progress = useProgressList();
  const error = challenges.error ?? progress.error;

  let body: ReactNode;
  if (challenges.isLoading || progress.isLoading) {
    body = <p>Načítám…</p>;
  } else if (error || !challenges.data || !progress.data) {
    body = <p>{getErrorMessage(error)}</p>;
  } else {
    body = (
      <>
        <ActiveChallengesSection active={getActiveChallenges(challenges.data, progress.data)} />
        <h2 className="mb-3 text-lg font-bold">Všechny výzvy</h2>
        <ChallengeList
          challenges={challenges.data}
          completedIds={getCompletedIds(challenges.data, progress.data)}
        />
      </>
    );
  }

  return (
    <>
      {intro}
      {body}
    </>
  );
}
