import type {
  ChallengeAudience,
  ChallengeDetail,
  ChallengeProgress,
  ChallengeSummary,
} from '@/features/challenges/types/challenge';

export interface ChallengeRepository {
  getChallenges(audience: ChallengeAudience): Promise<ChallengeSummary[]>;
  getChallengeById(audience: ChallengeAudience, id: string): Promise<ChallengeDetail>;
}

export interface ChallengeProgressRepository {
  getProgressList(): Promise<ChallengeProgress[]>;
  saveProgress(progress: ChallengeProgress): Promise<void>;
  deleteProgress(challengeId: string): Promise<void>;
}
