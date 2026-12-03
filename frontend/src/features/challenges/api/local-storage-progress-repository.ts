import { z } from 'zod';
import { challengeProgressSchema, type ChallengeProgress } from '@/features/challenges/types/challenge';
import type { ChallengeProgressRepository } from '@/features/challenges/api/repositories';

const KEY = 'challengery:progress:v2';
const listSchema = z.array(challengeProgressSchema);

export class LocalStorageProgressRepository implements ChallengeProgressRepository {
  private read(): ChallengeProgress[] {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? listSchema.parse(JSON.parse(raw)) : [];
    } catch {
      return [];
    }
  }
  private write(list: ChallengeProgress[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }
  async getProgressList() {
    return this.read();
  }
  async saveProgress(progress: ChallengeProgress) {
    const list = this.read();
    const index = list.findIndex((p) => p.challengeId === progress.challengeId);
    if (index >= 0) list[index] = progress;
    else list.push(progress);
    this.write(list);
  }
  async deleteProgress(challengeId: string) {
    this.write(this.read().filter((p) => p.challengeId !== challengeId));
  }
}
