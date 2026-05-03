export default function CTA() {
  const tracks = [
    {
      title: 'Validator operators',
      copy: 'Run privacy-preserving ordering infrastructure and earn from settlement integrity, not extraction.',
    },
    {
      title: 'Protocols and exchanges',
      copy: 'Integrate protected intent routing and offer users materially better execution quality.',
    },
    {
      title: 'Institutional allocators',
      copy: 'Back a market structure upgrade with measurable impact on execution fairness and user retention.',
    },
  ];

  return (
    <section id="cta" className="section-shell pt-10 md:pt-14">
      <div className="mx-auto w-full max-w-7xl">
        <div className="panel rounded-[2rem] p-8 text-center md:p-12">
          <span className="section-kicker">Get involved</span>
          <h2 className="section-title mx-auto max-w-4xl">
            Build the next execution layer where user intent is protected by default.
          </h2>
          <p className="section-subtitle mx-auto max-w-3xl">
            IntentVault is onboarding partners across validation, protocol integration, and strategic ecosystem growth.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#"
              className="rounded-full bg-white px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-[#091325] hover:translate-y-[-1px] hover:bg-cyan-200"
            >
              Request Partner Brief
            </a>
            <a
              href="#"
              className="rounded-full border border-white/25 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-100 hover:border-cyan-200"
            >
              Read Whitepaper
            </a>
            <a
              href="#"
              className="rounded-full border border-white/25 px-8 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-100 hover:border-amber-200"
            >
              Access Testnet
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {tracks.map((track) => (
            <article key={track.title} className="panel-muted rounded-3xl p-6">
              <h3 className="text-lg font-semibold">{track.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{track.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
