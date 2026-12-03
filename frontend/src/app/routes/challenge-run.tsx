import { useParams } from 'react-router-dom';
import { useChallenge } from '@/features/challenges/api/queries';
import { ChallengeStepsRunner } from '@/features/challenges/components/ChallengeStepsRunner';
import type { ChallengeAudience } from '@/features/challenges/types/challenge';
import { getErrorMessage } from '@/lib/api-error';

function ChallengeRunPage({ audience }: { audience: ChallengeAudience }) {
  const { id = '' } = useParams();
  const { data, isLoading, error } = useChallenge(audience, id);
  if (isLoading) return <p>Načítám…</p>;
  if (error || !data) return <p>{getErrorMessage(error, { notFound: 'Výzva se nenašla.' })}</p>;
  return <ChallengeStepsRunner challenge={data} />;
}

export const ChallengeRunRoute = () => <ChallengeRunPage audience="family" />;
export const AdultChallengeRunRoute = () => <ChallengeRunPage audience="adult" />;
