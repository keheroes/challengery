import { Compass, Footprints, PartyPopper } from 'lucide-react';

const STEPS = [
  { icon: Compass, title: 'Vyberte', text: 'Prolistujte výzvy a najděte tu, která vás zláká.' },
  { icon: Footprints, title: 'Plňte po krocích', text: 'Vlastním tempem, třeba dnes večer, nebo celý týden.' },
  { icon: PartyPopper, title: 'Oslavte', text: 'Na konci čekají konfety. Žádné body ani tlak na výkon.' },
];

export function HomeIntro() {
  return (
    <section className="mb-8 rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-rose-100">
      <h1 className="text-2xl font-extrabold text-rose-900">Z obyčejného dne malé dobrodružství</h1>
      <p className="mt-2 text-slate-600">
        <strong>Výzviště</strong> je místo, kde se odehrávají výzvy: drobné společné hry pro celou rodinu.
        Postavte bunkr z dek, upečte pizzu nebo vyrazte na procházku objevitelů. Důležité je být spolu,
        ne být dokonalí.
      </p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-3 sm:flex-col">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-link">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <div className="font-semibold">{title}</div>
              <p className="text-sm text-slate-500">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
