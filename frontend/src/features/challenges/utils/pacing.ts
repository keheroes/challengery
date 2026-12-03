import {type ChallengeFrequency} from "@/features/challenges/types/challenge";

/** Kdy se doporučeně otevře další krok. null = kdykoli. */
export function getNextStepAvailableAt(
  frequency: ChallengeFrequency,
  completedAtIso: string,
): Date | null {
  if (frequency === 'instant') return null;
  const d = new Date(completedAtIso);
  if (frequency === 'daily') return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  const daysUntilMonday = (8 - d.getDay()) % 7 || 7;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + daysUntilMonday);
}

export function describeAvailability(frequency: ChallengeFrequency, nextAt: Date): string {
  if (frequency === 'daily') return 'zítra';
  const date = new Intl.DateTimeFormat('cs-CZ', { day: 'numeric', month: 'numeric' }).format(nextAt);
  return `příští týden (v pondělí ${date})`;
}
