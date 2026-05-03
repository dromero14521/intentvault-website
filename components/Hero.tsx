export default function Hero() {
  const telemetry = [
    { label: 'Encrypted intents simulated', value: '12.4M' },
    { label: 'Recovered execution value', value: '$482M' },
    { label: 'Average slippage reduction', value: '19.7%' },
  ];

  const lifecycle = [
    'User submits an encrypted intent payload',
    'Distributed committee validates ciphertext and conditions',
    'Solvers bid without plaintext visibility',
    'Atomic settlement executes and refunds MEV delta',
  ];

  return (
    <section className="section-shell pb-20 pt-28 md:pt-36">
      <div className="mx-auto grid w-full max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <span className="section-kicker">Private-by-default intent execution</span>
          <h1 className="section-title max-w-3xl">
            A market where <span className="accent-gradient">intent privacy</span> and fair settlement are finally aligned.
          </h1>
          <p className="section-subtitle max-w-2xl">
            IntentVault is threshold-encrypted infrastructure for cross-chain execution. Solvers compete in the dark,
            users keep their edge, and recovered MEV flows back to the accounts that created it.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#cta"
              className="rounded-full bg-white px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-[#07101f] hover:translate-y-[-1px] hover:bg-cyan-200"
            >
              Partner With IntentVault
            </a>
            <a
              href="#solution"
              className="rounded-full border border-white/20 px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-slate-100 hover:border-cyan-200"
            >
              Explore Architecture
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            <span className="chip">BLS12-381 Threshold Cryptography</span>
            <span className="chip">Byzantine Consensus Engine</span>
            <span className="chip">Cross-Chain Atomic Settlement</span>
          </div>
        </div>

        <div className="panel relative overflow-hidden rounded-3xl p-6 md:p-8">
          <div className="absolute right-5 top-5 rounded-full border border-cyan-300/45 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
            Live Protocol Replay
          </div>
          <h2 className="text-2xl font-semibold md:text-3xl">Encrypted Intent Lifecycle</h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 md:text-base">
            Deterministic sequencing and privacy-preserving auction mechanics remove exploitable orderflow from the
            mempool while retaining full settlement composability.
          </p>

          <ol className="mt-8 space-y-3">
            {lifecycle.map((step, index) => (
              <li key={step} className="panel-muted flex items-start gap-3 rounded-2xl p-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cyan-200/40 text-xs font-semibold text-cyan-200">
                  {index + 1}
                </span>
                <span className="text-sm text-slate-200">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mx-auto mt-16 grid w-full max-w-7xl gap-4 sm:grid-cols-3">
        {telemetry.map((item) => (
          <article key={item.label} className="panel rounded-2xl px-5 py-6">
            <p className="text-3xl font-semibold md:text-4xl">{item.value}</p>
            <p className="mt-2 text-sm text-slate-300">{item.label}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
