import { z } from 'zod';

export const challengeAudienceSchema = z.enum(['family', 'adult']);
export type ChallengeAudience = z.infer<typeof challengeAudienceSchema>;

export const challengeFrequencySchema = z.enum(['instant', 'daily', 'weekly']);
export type ChallengeFrequency = z.infer<typeof challengeFrequencySchema>;

export const challengeSummarySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  audience: challengeAudienceSchema,
  frequency: challengeFrequencySchema,
  stepsCount: z.number().int().min(1),
});
export type ChallengeSummary = z.infer<typeof challengeSummarySchema>;

export const challengeStepObjectSchema = z.object({
  title: z.string().min(1).optional(),
  paragraphs: z.array(z.string().min(1)).min(1),
  items: z.array(z.string().min(1)).optional(),
});
export type ChallengeStep = z.infer<typeof challengeStepObjectSchema>;

/** Krok může být v datech i prostý string (zpětná kompatibilita), po načtení je vždy objekt. */
export const challengeStepSchema = z.union([
  z
    .string()
    .min(1)
    .transform((text): ChallengeStep => ({ paragraphs: [text] })),
  challengeStepObjectSchema,
]);

export const challengeDetailSchema = challengeSummarySchema.extend({
  steps: z.array(challengeStepSchema).min(1),
});
export type ChallengeDetail = z.infer<typeof challengeDetailSchema>;

export const challengeProgressSchema = z.object({
  challengeId: z.string().min(1),
  completedSteps: z.number().int().min(0),
  lastCompletedAt: z.string().datetime().nullable(),
});
export type ChallengeProgress = z.infer<typeof challengeProgressSchema>;

export const FREQUENCY_LABELS: Record<ChallengeFrequency, string> = {
  instant: 'Kdykoli',
  daily: 'Denní',
  weekly: 'Týdenní',
};
