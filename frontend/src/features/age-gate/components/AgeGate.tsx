import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { paths } from '@/config/paths';
import {useConfirmAge} from "@/features/age-gate/api/queries";

export function AgeGate() {
  const confirm = useConfirmAge();

  return (
    <section className="mx-auto max-w-md rounded-3xl bg-surface p-6 text-center shadow-sm ring-1 ring-rose-100">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-link">
        <Lock className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-extrabold">Sekce pro dospělé (18+)</h1>
      <p className="mt-2 text-slate-600">
        Najdete tu výzvy pro dospělé páry s lehce smyslovým nádechem. Pokračujte, jen pokud je vám 18 let nebo více.
      </p>
      <div className="mt-6 flex flex-col items-center gap-3">
        <button
          onClick={() => confirm.mutate()}
          className="rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Je mi 18, pokračovat
        </button>
        <Link to={paths.home.getHref()} className="text-sm text-slate-500 underline">
          Zpět na rodinné výzvy
        </Link>
      </div>
      <p className="mt-5 text-xs text-slate-400">Potvrzení platí jen do zavření záložky.</p>
    </section>
  );
}
