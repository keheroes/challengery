import { ChallengesOverview } from '@/features/challenges/components/ChallengesOverview';

export function AdultHomeRoute() {
  return (
    <ChallengesOverview
      audience="adult"
      intro={
        <section className="mb-8 rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-rose-100">
          <h1 className="text-2xl font-extrabold text-rose-900">Výzvy pro dva</h1>
          <p className="mt-2 text-slate-600">
            Drobné hry pro dospělé páry: trocha lichotek, blízkosti a jiskry. Žádný tlak, jen to, co vám oběma
            vyhovuje.
          </p>
        </section>
      }
    />
  );
}
