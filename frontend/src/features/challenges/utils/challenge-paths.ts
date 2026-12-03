import { paths } from '@/config/paths';
import {type ChallengeAudience} from "@/features/challenges/types/challenge";

export const listHref = (audience: ChallengeAudience) =>
  audience === 'adult' ? paths.adult.getHref() : paths.home.getHref();
export const challengeHref = (audience: ChallengeAudience, id: string) =>
  audience === 'adult' ? paths.adult.challenge.getHref(id) : paths.challenge.getHref(id);
export const runHref = (audience: ChallengeAudience, id: string) =>
  audience === 'adult' ? paths.adult.challengeRun.getHref(id) : paths.challengeRun.getHref(id);
