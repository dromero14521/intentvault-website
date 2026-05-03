export default function Features() {
  const features = [
    {
      title: 'Encrypted Mempool Boundary',
      description:
        'Intent payloads remain unreadable until committee quorum verifies execution conditions and release criteria.',
      tag: 'Privacy',
    },
    {
      title: 'Solver Competition Without Leakage',
      description:
        'Blind auction mechanics let solvers compete on quality of outcome, not their ability to exploit exposed orderflow.',
      tag: 'Auctions',
    },
    {
      title: 'Cross-Chain Native Settlement',
      description:
        'Atomic execution paths support Ethereum and major L2s while preserving deterministic finality constraints.',
      tag: 'Interop',
    },
    {
      title: 'MEV Redistribution Engine',
      description:
        'Recovered execution value is split through protocol rules, routing the majority directly to end users.',
      tag: 'Economics',
    },
    {
      title: 'Zero-Knowledge Compliance Layer',
      description:
        'Halo2 circuits prove settlement integrity and redistribution correctness without revealing private state.',
      tag: 'Proofs',
    },
    {
      title: 'Byzantine Fault Tolerant Core',
      description:
        'A PBFT-derived consensus module with DKG keeps intent execution resilient under adversarial committee behavior.',
      tag: 'Consensus',
    },
  ];

  return (
    <section id="features" className="section-shell">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Capabilities</span>
        <h2 className="section-title max-w-4xl">Designed for institutions, power users, and solver networks at production scale.</h2>
        <p className="section-subtitle">
          IntentVault combines cryptography, consensus, and incentive design into one execution fabric that scales
          without exposing user intent.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="panel group rounded-3xl p-7 hover:border-cyan-200/45"
            >
              <span className="chip text-cyan-200">{feature.tag}</span>
              <h3 className="mt-5 text-2xl font-semibold leading-tight">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 md:text-base">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
