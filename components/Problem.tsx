export default function Problem() {
  const painPoints = [
    {
      stat: '$673M+',
      title: 'Annual extractive MEV',
      description:
        'Public orderflow leaks user intent to every watcher, creating a permanent tax through sandwiching and replay.',
    },
    {
      stat: '15-25%',
      title: 'Execution price distortion',
      description:
        'Cross-venue routing without protected auctions exposes users to avoidable slippage and spread widening.',
    },
    {
      stat: '0',
      title: 'Privacy guarantees on most intent rails',
      description:
        'Current systems reveal payloads before finalization, giving sophisticated actors deterministic arbitrage access.',
    },
    {
      stat: 'Fragmented',
      title: 'Cross-chain liquidity outcomes',
      description:
        'Bridge latency and siloed solvers create inconsistent fills and unreliable user outcomes in high-volatility windows.',
    },
  ];

  return (
    <section id="problem" className="section-shell">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Why the market breaks</span>
        <h2 className="section-title max-w-4xl">The current execution layer rewards extraction, not user outcomes.</h2>
        <p className="section-subtitle">
          MEV is not a side effect anymore. It is infrastructure-level leakage caused by transparent pre-trade data and
          adversarial ordering incentives.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {painPoints.map((point) => (
            <article key={point.title} className="panel rounded-3xl p-7 md:p-8">
              <p className="text-sm uppercase tracking-[0.14em] text-amber-200">{point.stat}</p>
              <h3 className="mt-3 text-2xl font-semibold">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
