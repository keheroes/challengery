import { config } from '@/config';
import { supabase } from '@/lib/supabase';
import {JsonChallengeRepository} from "@/features/challenges/api/json-challenge-repository";
import { LocalStorageProgressRepository } from '@/features/challenges/api/local-storage-progress-repository';
import { SupabaseChallengeRepository } from '@/features/challenges/api/supabase-challenge-repository';
import { SupabaseProgressRepository } from '@/features/challenges/api/supabase-progress-repository';
import type { ChallengeProgressRepository, ChallengeRepository } from '@/features/challenges/api/repositories';
import type { ChallengeAudience } from '@/features/challenges/types/challenge';

const useSupabase = config.dataSource === 'supabase';
const challengeRepo: ChallengeRepository = useSupabase
  ? new SupabaseChallengeRepository(supabase)
  : new JsonChallengeRepository();
const progressRepo: ChallengeProgressRepository = useSupabase
  ? new SupabaseProgressRepository(supabase)
  : new LocalStorageProgressRepository();

export const dataService = {
  getChallenges: (audience: ChallengeAudience) => challengeRepo.getChallenges(audience),
  getChallengeById: (audience: ChallengeAudience, id: string) =>
    challengeRepo.getChallengeById(audience, id),
  getProgress: () => progressRepo.getProgressList(),
  startChallenge: async (id: string) => {
    const list = await progressRepo.getProgressList();
    if (!list.some((p) => p.challengeId === id)) {
      await progressRepo.saveProgress({ challengeId: id, completedSteps: 0, lastCompletedAt: null });
    }
  },
  completeStep: (id: string, completedSteps: number) =>
    progressRepo.saveProgress({
      challengeId: id,
      completedSteps,
      lastCompletedAt: new Date().toISOString(),
    }),
  stepBack: async (id: string) => {
    const list = await progressRepo.getProgressList();
    const current = list.find((p) => p.challengeId === id);
    if (!current || current.completedSteps === 0) return;
    await progressRepo.saveProgress({
      challengeId: id,
      completedSteps: current.completedSteps - 1,
      lastCompletedAt: null,
    });
  },
  endChallenge: (id: string) => progressRepo.deleteProgress(id),
  restartChallenge: (id: string) =>
    progressRepo.saveProgress({ challengeId: id, completedSteps: 0, lastCompletedAt: null }),
};
