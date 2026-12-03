import { z } from 'zod';
import { api } from '@/lib/api-client';
import { parseWith } from '@/lib/api-error';
import {
  challengeDetailSchema,
  challengeSummarySchema,
  type ChallengeAudience,
} from '@/features/challenges/types/challenge';
import type { ChallengeRepository } from '@/features/challenges/api/repositories';

const baseFor = (audience: ChallengeAudience) =>
  audience === 'adult' ? '/data/adult' : '/data';

export class JsonChallengeRepository implements ChallengeRepository {
  async getChallenges(audience: ChallengeAudience) {
    return parseWith(
      z.array(challengeSummarySchema),
      await api.get(`${baseFor(audience)}/challenges.json`),
    );
  }
  async getChallengeById(audience: ChallengeAudience, id: string) {
    return parseWith(
      challengeDetailSchema,
      await api.get(`${baseFor(audience)}/challenges/${encodeURIComponent(id)}.json`),
    );
  }
}
