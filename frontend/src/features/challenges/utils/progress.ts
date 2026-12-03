import type { ChallengeProgress, ChallengeSummary } from "@/features/challenges/types/challenge";

export type ActiveChallenge = { challenge: ChallengeSummary; progress: ChallengeProgress };

/** Pracuje jen s předaným seznamem výzev, takže výzvy jiné cílové skupiny se sem nedostanou. */
export function getActiveChallenges(
  all: ChallengeSummary[],
  progress: ChallengeProgress[],
): ActiveChallenge[] {
  const byId = new Map(progress.map((p) => [p.challengeId, p]));
  return all.flatMap((challenge) => {
    const p = byId.get(challenge.id);
    return p && p.completedSteps < challenge.stepsCount ? [{ challenge, progress: p }] : [];
  });
}

export function getCompletedIds(all: ChallengeSummary[], progress: ChallengeProgress[]): Set<string> {
  const byId = new Map(progress.map((p) => [p.challengeId, p.completedSteps]));
  return new Set(all.filter((c) => (byId.get(c.id) ?? -1) >= c.stepsCount).map((c) => c.id));
}
