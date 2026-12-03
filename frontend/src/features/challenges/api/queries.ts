import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dataService } from '@/features/challenges/api/data-service';
import type { ChallengeAudience } from '@/features/challenges/types/challenge';

const keys = {
  list: (audience: ChallengeAudience) => ['challenges', audience] as const,
  detail: (audience: ChallengeAudience, id: string) => ['challenges', audience, id] as const,
  progress: ['progress'] as const,
};

export const useChallenges = (audience: ChallengeAudience) =>
  useQuery({ queryKey: keys.list(audience), queryFn: () => dataService.getChallenges(audience) });

export const useChallenge = (audience: ChallengeAudience, id: string) =>
  useQuery({
    queryKey: keys.detail(audience, id),
    queryFn: () => dataService.getChallengeById(audience, id),
    enabled: !!id,
  });

export const useProgressList = () =>
  useQuery({ queryKey: keys.progress, queryFn: dataService.getProgress });

export const useChallengeProgress = (id: string) =>
  useQuery({
    queryKey: keys.progress,
    queryFn: dataService.getProgress,
    select: (list) => list.find((p) => p.challengeId === id),
  });

function useProgressMutation<T>(fn: (v: T) => Promise<unknown>) {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => qc.invalidateQueries({ queryKey: keys.progress }) });
}

export const useStartChallenge = () => useProgressMutation((id: string) => dataService.startChallenge(id));
export const useCompleteStep = () =>
  useProgressMutation((v: { id: string; completedSteps: number }) =>
    dataService.completeStep(v.id, v.completedSteps),
  );
export const useStepBack = () => useProgressMutation((id: string) => dataService.stepBack(id));
export const useEndChallenge = () => useProgressMutation((id: string) => dataService.endChallenge(id));
export const useRestartChallenge = () => useProgressMutation((id: string) => dataService.restartChallenge(id));
