import { ExternalLink, PhoneCall } from 'lucide-react';

interface EducationAndHelpProps {
  easyRead: boolean;
}

const APPROACH_PATTERNS = [
  {
    index: '01.',
    title: 'Bank & KYC Block Alerts',
    easy: 'Fake SMS saying your bank account will close in 2 hours unless you click a link.',
    detail:
      'Scammers send urgent texts claiming PAN/KYC expiry with lookalike sites like "sbi-kyc-update.xyz". Real banks let you update KYC inside their official app or branch.',
  },
  {
    index: '02.',
    title: 'Parcel & Customs Fee Links',
    easy: 'Fake delivery message asking for ₹25 or ₹50 to redeliver a package.',
    detail:
      'Tiny fee demands (₹10–₹50) are used to steal your full debit/credit card number and OTP on fake courier domains masquerading as India Post or Blue Dart.',
  },
  {
    index: '03.',
    title: 'Digital Arrest & Police Threats',
    easy: 'Scary notice claiming police or CBI will arrest you on a video call.',
    detail:
      'Indian Police, CBI, RBI, and TRAI NEVER conduct "digital arrests" or demand you stay on a secret call. Hang up immediately and speak with your family.',
  },
  {
    index: '04.',
    title: 'Job & Internship Registration Fees',
    easy: 'Easy work-from-home offer asking you to pay a fee first.',
    detail:
      'Offers promising daily income, no interviews, or requiring upfront "registration" or "laptop" deposits via shortened links or Telegram are classic traps.',
  },
];

export function EducationAndHelp({ easyRead }: EducationAndHelpProps) {
  return (
    <>
      <section
        id="common-scams"
        aria-labelledby="common-scams-heading"
        className="mt-14 pt-10 border-t border-slate-200"
      >
        <div className="max-w-2xl">
          <h2
            id="common-scams-heading"
            className={`font-display font-bold text-slate-950 text-balance ${
              easyRead ? 'text-3xl' : 'text-2xl'
            }`}
          >
            How Scams First Reach You
          </h2>
          <p
            className={`mt-2 text-slate-600 leading-relaxed ${
              easyRead ? 'text-lg' : 'text-[15px]'
            }`}
          >
            Stage 01 ("The Approach") happens the moment a suspicious link or message lands on your phone. Stopping here keeps your money and data safe.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPROACH_PATTERNS.map((item) => (
            <div
              key={item.index}
              className={`bg-white rounded-xl border ${
                easyRead ? 'border-slate-900 border-2 p-6' : 'border-slate-200 p-5'
              }`}
            >
              <div className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                {item.index}
              </div>
              <h3
                className={`mt-2 font-display font-semibold text-slate-950 ${
                  easyRead ? 'text-xl' : 'text-base'
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-2 text-slate-600 leading-relaxed ${
                  easyRead ? 'text-base' : 'text-sm'
                }`}
              >
                {easyRead ? item.easy : item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="emergency-help"
        aria-labelledby="emergency-help-heading"
        className="mt-12 bg-slate-950 text-white rounded-xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2
              id="emergency-help-heading"
              className={`font-display font-bold tracking-tight text-balance ${
                easyRead ? 'text-3xl' : 'text-2xl'
              }`}
            >
              Already clicked a link or shared an OTP?
            </h2>
            <p
              className={`mt-2.5 text-slate-300 leading-relaxed ${
                easyRead ? 'text-lg' : 'text-[15px]'
              }`}
            >
              Act quickly, stay calm, and report it right away. Freezing a fraudulent transfer within the first hour gives banks the best chance to block it.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="tel:1930"
              className="rounded-lg bg-white/10 border border-white/15 p-4 hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex items-center justify-between text-slate-300 text-xs">
                <span>National Helpline</span>
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
                1930
              </div>
              <div className="mt-1 text-xs text-slate-300">24×7 financial fraud</div>
            </a>

            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white/10 border border-white/15 p-4 hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex items-center justify-between text-slate-300 text-xs">
                <span>Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="mt-2 font-display text-base font-semibold text-white">
                cybercrime.gov.in
              </div>
              <div className="mt-1 text-xs text-slate-300">File a complaint</div>
            </a>

            <a
              href="https://sancharsaathi.gov.in/sfc/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-white/10 border border-white/15 p-4 hover:bg-white/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex items-center justify-between text-slate-300 text-xs">
                <span>Chakshu Portal</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="mt-2 font-display text-base font-semibold text-white">
                Sanchar Saathi
              </div>
              <div className="mt-1 text-xs text-slate-300">Report scam links</div>
            </a>
          </div>
        </div>
      </section>

      <footer className="mt-12 pt-6 pb-10 border-t border-slate-200 text-slate-600">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <p className={`max-w-3xl leading-relaxed ${easyRead ? 'text-base' : 'text-xs'}`}>
            <strong className="text-slate-900">Safety Disclaimer:</strong> Automated link and text checks assist you in spotting common scam tactics, but no tool is 100% foolproof. New scam websites appear every hour. Always verify urgent financial, legal, or delivery requests directly through an official app, website, or known helpline before paying or sharing OTPs.
          </p>
          <p className="text-xs text-slate-500 whitespace-nowrap shrink-0">
            ApproachShield · Stage 01 Protection
          </p>
        </div>
      </footer>
    </>
  );
}
