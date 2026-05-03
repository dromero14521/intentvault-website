export default function Solution() {
  const architectureFlow = [
    {
      title: 'Ciphered Intent Intake',
      body: 'Orders are threshold-encrypted at submission, removing plaintext visibility from validators and relays.',
    },
    {
      title: 'Distributed Verification',
      body: 'A Byzantine committee checks policy constraints and signature integrity before decryption quorum is possible.',
    },
    {
      title: 'Blind Solver Auction',
      body: 'Solvers bid on intent classes, not exploitable payload details, creating fairer and more competitive pricing.',
    },
    {
      title: 'Atomic Multi-Chain Finality',
      body: 'Settlement and redistribution finalize in one deterministic pipeline across connected execution domains.',
    },
  ];

  const guarantees = [
    { value: '70%', label: 'Recovered value returned to users' },
    { value: '<150ms', label: 'Target sequencing latency' },
    { value: '1/3', label: 'Byzantine fault tolerance' },
  ];

  return (
    <section id="solution" className="section-shell pt-8 md:pt-12">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Protocol architecture</span>
        <h2 className="section-title max-w-4xl">IntentVault removes information asymmetry before block builders can monetize it.</h2>
        <p className="section-subtitle">
          The protocol combines threshold encryption, Byzantine quorum safeguards, and deterministic settlement routing
          to make fair execution the default behavior.
        </p>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {architectureFlow.map((stage, index) => (
            <article key={stage.title} className="panel rounded-3xl p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-200/45 text-xs font-semibold text-cyan-200">
                  {index + 1}
                </span>
                <h3 className="text-xl font-semibold">{stage.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">{stage.body}</p>
            </article>
          ))}
        </div>

        <div className="panel mt-8 rounded-3xl p-7 md:p-9">
          <h3 className="text-2xl font-semibold">Execution guarantees</h3>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {guarantees.map((item) => (
              <div key={item.label} className="panel-muted rounded-2xl p-5">
                <p className="text-3xl font-semibold text-cyan-200">{item.value}</p>
                <p className="mt-2 text-sm text-slate-200">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
