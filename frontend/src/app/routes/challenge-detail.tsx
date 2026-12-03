import { useParams } from 'react-router-dom';
import { useChallenge } from '@/features/challenges/api/queries';
import { ChallengeDetailPreview } from '@/features/challenges/components/ChallengeDetailPreview';
import type { ChallengeAudience } from '@/features/challenges/types/challenge';
import { getErrorMessage } from '@/lib/api-error';

function ChallengeDetailPage({ audience }: { audience: ChallengeAudience }) {
  const { id = '' } = useParams();
  const { data, isLoading, error } = useChallenge(audience, id);
  if (isLoading) return <p>Načítám…</p>;
  if (error || !data) return <p>{getErrorMessage(error, { notFound: 'Výzva se nenašla.' })}</p>;
  return <ChallengeDetailPreview challenge={data} />;
}

export const ChallengeDetailRoute = () => <ChallengeDetailPage audience="family" />;
export const AdultChallengeDetailRoute = () => <ChallengeDetailPage audience="adult" />;
