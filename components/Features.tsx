export default function Features() {
  const features = [
    {
      title: 'Private Execution',
      description: 'Threshold encryption ensures no single party sees plaintext until final settlement.',
      icon: '🔒',
    },
    {
      title: 'MEV Elimination',
      description: 'Deterministic execution prevents front-running and sandwich attacks.',
      icon: '🚫',
    },
    {
      title: 'Cross-Chain Native',
      description: 'Settle intents atomically across Ethereum, Arbitrum, Optimism, Solana, and more.',
      icon: '🌉',
    },
    {
      title: 'Fair Solver Auction',
      description: 'Solvers compete for execution rights in sealed-bid Dutch auction format.',
      icon: '⚡',
    },
    {
      title: 'Zero-Knowledge Proofs',
      description: 'Halo2 circuits verify compliance and MEV redistribution without exposure.',
      icon: '📜',
    },
    {
      title: 'Byzantine Resilient',
      description: 'PBFT consensus with 1/3 fault tolerance through distributed key generation.',
      icon: '✓',
    },
  ];

  return (
    <section id="features" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Core Features</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Built on proven cryptographic primitives and production-grade consensus.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-lg p-8 hover:border-blue-500 smooth-transition glow-hover space-y-4"
            >
              <div className="text-4xl">{feature.icon}</div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-slate-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
