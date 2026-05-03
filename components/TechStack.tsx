export default function TechStack() {
  const architectureLayers = [
    {
      title: 'Cryptography Layer',
      description: 'BLS12-381 threshold primitives, distributed key generation, and aggregated signatures.',
    },
    {
      title: 'Consensus Layer',
      description: 'PBFT-derived validator network with deterministic quorum and fault isolation controls.',
    },
    {
      title: 'Execution Layer',
      description: 'Intent parsing, solver auction routing, and cross-domain settlement orchestration.',
    },
    {
      title: 'Proof Layer',
      description: 'Halo2 circuits for settlement validity, redistribution correctness, and auditability.',
    },
  ];

  const implementationStack = [
    ['Core language', 'Rust 2021'],
    ['Crypto toolkit', 'arkworks + BLS12-381'],
    ['Proof framework', 'Halo2'],
    ['Consensus model', 'PBFT + DKG'],
    ['Cross-chain messaging', 'LayerZero-compatible'],
    ['Testing coverage', '353+ protocol tests'],
  ];

  return (
    <section className="section-shell pt-10 md:pt-14">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Implementation depth</span>
        <h2 className="section-title max-w-4xl">Built on cryptographic primitives that already survive production conditions.</h2>
        <p className="section-subtitle">
          IntentVault is engineered as a layered protocol stack so teams can integrate execution privacy without
          replacing their existing infrastructure.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="panel rounded-3xl p-7 md:p-8">
            <h3 className="text-2xl font-semibold">Layered architecture</h3>
            <div className="mt-6 space-y-4">
              {architectureLayers.map((layer) => (
                <div key={layer.title} className="panel-muted rounded-2xl p-4">
                  <h4 className="text-lg font-semibold">{layer.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300 md:text-base">{layer.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-3xl p-7 md:p-8">
            <h3 className="text-2xl font-semibold">Production stack</h3>
            <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#091325]/70">
              {implementationStack.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 px-4 py-3 text-sm md:text-base">
                  <span className="text-slate-300">{label}</span>
                  <span className="font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-4 text-sm leading-relaxed text-emerald-100">
              Security review cadence is aligned with every major deployment milestone to keep cryptography and economic
              assumptions continuously validated.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
