import type { ChallengeStep } from "@/features/challenges/types/challenge";

export function ChallengeStepContent({
  step,
  showTitle = true,
  compact = false,
}: {
  step: ChallengeStep;
  showTitle?: boolean;
  compact?: boolean;
}) {
  const text = compact ? 'text-base' : 'text-lg';
  return (
    <div className="space-y-3">
      {showTitle && step.title && <h3 className="text-lg font-semibold">{step.title}</h3>}
      {step.paragraphs.map((p, i) => (
        <p key={i} className={`${text} leading-relaxed`}>
          {p}
        </p>
      ))}
      {step.items && (
        <ul className={`${text} list-disc space-y-1 pl-5`}>
          {step.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
