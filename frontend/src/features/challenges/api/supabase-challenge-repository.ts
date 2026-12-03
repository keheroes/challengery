import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChallengeAudience, ChallengeDetail, ChallengeSummary } from '@/features/challenges/types/challenge';
import type { ChallengeRepository } from '@/features/challenges/api/repositories';

// Skeleton for phase 2. Adult challenges should be protected by row level security.
export class SupabaseChallengeRepository implements ChallengeRepository {
  constructor(private readonly client: SupabaseClient) {}
  async getChallenges(_audience: ChallengeAudience): Promise<ChallengeSummary[]> {
    void this.client;
    throw new Error('SupabaseChallengeRepository is not implemented yet (phase 2)');
  }
  async getChallengeById(_audience: ChallengeAudience, _id: string): Promise<ChallengeDetail> {
    throw new Error('SupabaseChallengeRepository is not implemented yet (phase 2)');
  }
}
