export default function Roadmap() {
  const phases = [
    {
      quarter: 'Q2 2026',
      title: 'Testnet Launch',
      items: [
        'Deploy across 5 chains (Ethereum, Arbitrum, Optimism, Solana, Polygon)',
        'Public validator registry & 50+ early validator cohort',
        '10K+ user testnet beta with solvers',
        'Security audit completion',
      ],
      status: 'In Progress',
      color: 'from-blue-500/20 to-blue-600/10',
    },
    {
      quarter: 'Q3 2026',
      title: 'Mainnet Alpha',
      items: [
        'Mainnet launch on Ethereum L1 & Arbitrum',
        'Validator onboarding: 50+ active nodes',
        'Solver network expansion: 20+ registered solvers',
        'TVL target: $50M+ intent value locked',
      ],
      status: 'Planned',
      color: 'from-purple-500/20 to-purple-600/10',
    },
    {
      quarter: 'Q4 2026',
      title: 'Multi-Chain Expansion',
      items: [
        'Cross-chain settlement fully operational',
        'Mainnet: Optimism, Solana, Polygon, Base',
        'Token launch & validator staking (32 VAULT)',
        'MEV redistribution: $10M+ recovered to users',
      ],
      status: 'Planned',
      color: 'from-pink-500/20 to-pink-600/10',
    },
    {
      quarter: 'Q1 2027',
      title: 'Governance & Beyond',
      items: [
        'DAO launch with governance token',
        'Community-driven protocol upgrades',
        'Analytics dashboard for MEV tracking',
        'Integration with 10+ DEXs & protocols',
      ],
      status: 'Future',
      color: 'from-green-500/20 to-green-600/10',
    },
  ];

  return (
    <section id="roadmap" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Development Roadmap</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Clear milestones on the path to multi-chain MEV elimination.
        </p>

        <div className="space-y-6">
          {phases.map((phase, index) => (
            <div
              key={index}
              className={`bg-gradient-to-r ${phase.color} border border-slate-700 rounded-lg p-8`}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-sm font-bold text-blue-400 mb-2">{phase.quarter}</p>
                  <h3 className="text-2xl font-bold">{phase.title}</h3>
                </div>
                <span className="bg-slate-700/50 px-4 py-2 rounded text-sm font-semibold">
                  {phase.status}
                </span>
              </div>

              <ul className="space-y-3">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <span className="text-green-400 font-bold mt-1">✓</span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500/10 to-purple-600/10 border border-blue-800/30 rounded-lg p-8 text-center">
          <p className="text-xl font-bold mb-2">Year 5 Projection</p>
          <p className="text-slate-300 mb-4">
            $80-120M ARR base case | $200-400M bull case | $1.6B-$3.6B valuation
          </p>
          <p className="text-sm text-slate-400">
            Break-even Month 24-28 • Profitability Month 30-36 • TAM: $400B+ institutional flows
          </p>
        </div>
      </div>
    </section>
  );
}
