import { useEffect, useRef, useState } from 'react';
import { CircleX, EllipsisVertical, RotateCcw, Undo2 } from 'lucide-react';
import { ConfirmDialog } from '@/components/confirm-dialog';
import {useEndChallenge, useRestartChallenge, useStepBack} from "@/features/challenges/api/queries";

type Pending = 'reset' | 'end' | null;

export function ChallengeActionsMenu({
  challengeId,
  completedSteps,
  onEnded,
  placement = 'down',
}: {
  challengeId: string;
  completedSteps: number;
  onEnded?: () => void;
  placement?: 'down' | 'up';
}) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<Pending>(null);
  const ref = useRef<HTMLDivElement>(null);
  const stepBack = useStepBack();
  const restart = useRestartChallenge();
  const end = useEndChallenge();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const itemClass =
    'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-rose-100 disabled:opacity-40 disabled:hover:bg-transparent';
  const atStart = completedSteps === 0;

  return (
    <>
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Možnosti výzvy"
          aria-haspopup="menu"
          aria-expanded={open}
          className="rounded-lg p-2 text-slate-400 hover:bg-rose-100 hover:text-slate-600"
        >
          <EllipsisVertical className="h-5 w-5" />
        </button>
        {open && (
          <div
            role="menu"
            className={`absolute right-0 z-20 w-52 rounded-xl bg-surface p-1 shadow-lg ring-1 ring-rose-200 ${
              placement === 'up' ? 'bottom-full mb-1' : 'mt-1'
            }`}
          >
            <button
              role="menuitem"
              disabled={atStart}
              className={itemClass}
              onClick={async () => {
                setOpen(false);
                await stepBack.mutateAsync(challengeId);
              }}
            >
              <Undo2 className="h-4 w-4" /> Vrátit krok zpět
            </button>
            <button
              role="menuitem"
              disabled={atStart}
              className={itemClass}
              onClick={() => {
                setOpen(false);
                setPending('reset');
              }}
            >
              <RotateCcw className="h-4 w-4" /> Resetovat úkol
            </button>
            <button
              role="menuitem"
              className={itemClass}
              onClick={() => {
                setOpen(false);
                setPending('end');
              }}
            >
              <CircleX className="h-4 w-4" /> Ukončit výzvu
            </button>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={pending === 'reset'}
        title="Resetovat úkol?"
        description="Postup se vrátí na 1. krok. Původní postup už nepůjde obnovit."
        confirmLabel="Resetovat"
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          await restart.mutateAsync(challengeId);
          setPending(null);
        }}
      />
      <ConfirmDialog
        open={pending === 'end'}
        title="Ukončit výzvu?"
        description="Výzva zmizí z rozpracovaných a smaže se její postup. Kdykoli ji můžete začít znovu."
        confirmLabel="Ukončit"
        onCancel={() => setPending(null)}
        onConfirm={async () => {
          await end.mutateAsync(challengeId);
          setPending(null);
          onEnded?.();
        }}
      />
    </>
  );
}
