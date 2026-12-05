import { ShieldCheck } from 'lucide-react';

interface EmptyGuideProps {
  easyRead: boolean;
}

export function EmptyGuide({ easyRead }: EmptyGuideProps) {
  const checks = [
    {
      num: '01.',
      title: 'Checks the real website owner',
      easy: 'Finds the real website name hidden inside tricky links.',
      detail: 'Spots lookalike spellings, sneaky subdomains, raw IP addresses, and shortened links.',
    },
    {
      num: '02.',
      title: 'Spots panic and pressure tricks',
      easy: 'Catches scary deadlines, secret calls, and fake fees.',
      detail: 'Flags fake 2-hour KYC blocks, "digital arrest" threats, secrecy demands, and upfront fees.',
    },
    {
      num: '03.',
      title: 'Gives calm next steps',
      easy: 'Tells you clearly what to do next and who to call.',
      detail: 'Provides plain-English advice, a read-aloud option, and a ready-to-share family warning.',
    },
  ];

  return (
    <section
      aria-label="How ApproachShield checks messages"
      className={`bg-white rounded-xl border flex flex-col justify-between h-full ${
        easyRead ? 'border-slate-900 border-2 p-6 sm:p-8' : 'border-slate-200 p-6 sm:p-7'
      }`}
    >
      <div>
        <div className="w-11 h-11 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center mb-5">
          <ShieldCheck className="w-6 h-6 text-slate-800" aria-hidden="true" />
        </div>

        <h2
          className={`font-display font-bold text-slate-950 text-balance ${
            easyRead ? 'text-2xl' : 'text-xl'
          }`}
        >
          Your safety result will appear here
        </h2>
        <p
          className={`mt-2 text-slate-600 leading-relaxed ${
            easyRead ? 'text-lg' : 'text-[15px]'
          }`}
        >
          {easyRead
            ? 'Paste any link or message on the left, or tap one of the 5 sample buttons to see how it works.'
            : 'Paste a suspicious SMS, WhatsApp forward, email, or link on the left — or choose one of the five sample examples to see an instant breakdown.'}
        </p>

        <ol className="mt-7 divide-y divide-slate-200 border-t border-slate-200">
          {checks.map((item) => (
            <li key={item.num} className="py-4 flex items-start gap-3.5">
              <span className="font-mono text-sm font-semibold text-slate-500 tabular-nums pt-0.5 shrink-0">
                {item.num}
              </span>
              <div>
                <h3
                  className={`font-display font-semibold text-slate-950 ${
                    easyRead ? 'text-lg' : 'text-sm'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-slate-600 leading-relaxed ${
                    easyRead ? 'text-base' : 'text-sm'
                  }`}
                >
                  {easyRead ? item.easy : item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <p
        className={`mt-6 pt-4 border-t border-slate-200 text-slate-500 ${
          easyRead ? 'text-base' : 'text-xs'
        }`}
      >
        If you are on a stressful phone call right now demanding money or secrecy, hang up first and call a trusted family member.
      </p>
    </section>
  );
}
