import { FREQUENCY_LABELS, type ChallengeFrequency } from "@/features/challenges/types/challenge";

const styles: Record<ChallengeFrequency, string> = {
  instant: 'bg-pink-100 text-pink-700',
  daily: 'bg-sky-100 text-sky-700',
  weekly: 'bg-emerald-100 text-emerald-700',
};

export function ChallengeFrequencyBadge({ frequency }: { frequency: ChallengeFrequency }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[frequency]}`}>
      {FREQUENCY_LABELS[frequency]}
    </span>
  );
}
