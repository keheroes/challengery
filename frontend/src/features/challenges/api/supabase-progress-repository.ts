import type { SupabaseClient } from '@supabase/supabase-js';
import type { ChallengeProgress } from '@/features/challenges/types/challenge';
import type { ChallengeProgressRepository } from '@/features/challenges/api/repositories';

// Skeleton for phase 2.
export class SupabaseProgressRepository implements ChallengeProgressRepository {
  constructor(private readonly client: SupabaseClient) {}
  async getProgressList(): Promise<ChallengeProgress[]> {
    void this.client;
    throw new Error('SupabaseProgressRepository is not implemented yet (phase 2)');
  }
  async saveProgress(_progress: ChallengeProgress): Promise<void> {
    throw new Error('SupabaseProgressRepository is not implemented yet (phase 2)');
  }
  async deleteProgress(_challengeId: string): Promise<void> {
    throw new Error('SupabaseProgressRepository is not implemented yet (phase 2)');
  }
}
