import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { AgeGate } from '@/features/age-gate/components/AgeGate';
import { useAgeConfirmation, useRevokeAge } from '@/features/age-gate/api/queries';

function useAdultPageMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Výzviště – pro dva';
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => {
      document.title = prevTitle;
      meta.remove();
    };
  }, []);
}

export function AdultLayoutRoute() {
  const { data: confirmed, isLoading } = useAgeConfirmation();
  const revoke = useRevokeAge();
  useAdultPageMeta();

  if (isLoading) return null;
  if (!confirmed) return <AgeGate />;

  return (
    <>
      <div className="mb-4 flex justify-end">
        <button onClick={() => revoke.mutate()} className="text-sm text-slate-400 underline">
          Zamknout sekci
        </button>
      </div>
      <Outlet />
    </>
  );
}
