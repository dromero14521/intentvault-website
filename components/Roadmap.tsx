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
      progress: '68%',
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
      progress: '35%',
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
      progress: '18%',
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
      progress: '5%',
    },
  ];

  return (
    <section id="roadmap" className="section-shell">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Execution plan</span>
        <h2 className="section-title max-w-4xl">Roadmap built around protocol hardening, not just feature shipping.</h2>
        <p className="section-subtitle">
          Every phase combines technical delivery, validator onboarding, and measurable user value capture targets.
        </p>

        <div className="mt-12 space-y-5">
          {phases.map((phase, index) => (
            <article key={index} className="panel rounded-3xl p-6 md:p-8">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">{phase.quarter}</p>
                  <h3 className="mt-2 text-2xl font-semibold">{phase.title}</h3>
                </div>
                <div className="chip text-slate-100">{phase.status}</div>
              </div>

              <ul className="space-y-2.5">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 text-cyan-200">•</span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-slate-300">
                  <span>Delivery Progress</span>
                  <span>{phase.progress}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-amber-300" style={{ width: phase.progress }} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="panel mt-8 rounded-3xl p-8 text-center">
          <p className="text-xl font-semibold md:text-2xl">Year 5 outlook</p>
          <p className="mt-2 text-slate-200">
            $80-120M ARR base case | $200-400M bull case | $1.6B-$3.6B valuation
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Break-even Month 24-28 • Profitability Month 30-36 • TAM: $400B+ institutional flows
          </p>
        </div>
      </div>
    </section>
  );
}
