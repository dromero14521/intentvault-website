export default function Tokenomics() {
  const allocation = [
    { label: 'Community (validators, users, LP incentives)', percentage: 30, color: 'from-cyan-400 to-cyan-300' },
    { label: 'Investors', percentage: 25, color: 'from-sky-300 to-sky-200' },
    { label: 'Team (5-year vesting)', percentage: 20, color: 'from-amber-300 to-orange-300' },
    { label: 'Development fund', percentage: 15, color: 'from-emerald-300 to-teal-300' },
    { label: 'Liquidity operations', percentage: 10, color: 'from-indigo-300 to-indigo-200' },
  ];

  return (
    <section id="tokenomics" className="section-shell">
      <div className="mx-auto w-full max-w-7xl">
        <span className="section-kicker">Token design</span>
        <h2 className="section-title max-w-4xl">VAULT aligns validator incentives with user-protective execution.</h2>
        <p className="section-subtitle">
          Token economics are structured around protocol security, long-term ecosystem expansion, and transparent value
          redistribution mechanics.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div className="panel rounded-3xl p-7 md:p-8">
            <h3 className="text-2xl font-semibold">Allocation model (100M VAULT)</h3>
            <div className="mt-6 space-y-4">
              {allocation.map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-200">{item.label}</span>
                    <span className="font-semibold text-white">{item.percentage}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className={`h-2 rounded-full bg-gradient-to-r ${item.color}`} style={{ width: `${item.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-3xl p-7 md:p-8">
            <h3 className="text-2xl font-semibold">Validator economics</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="panel-muted rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-slate-300">Minimum stake</p>
                <p className="mt-2 text-3xl font-semibold">32 VAULT</p>
              </div>
              <div className="panel-muted rounded-2xl p-4">
                <p className="text-xs uppercase tracking-[0.14em] text-slate-300">Target yield</p>
                <p className="mt-2 text-3xl font-semibold text-emerald-200">20% APY</p>
              </div>
              <div className="panel-muted rounded-2xl p-4 sm:col-span-2">
                <p className="text-xs uppercase tracking-[0.14em] text-slate-300">Slashing policy</p>
                <p className="mt-2 text-sm text-slate-200">
                  2% for detectable leakage • 10% for failed execution • 100% for Byzantine behavior.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="panel mt-8 rounded-3xl p-7 md:p-8">
          <h3 className="text-2xl font-semibold">MEV redistribution</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="panel-muted rounded-2xl p-5">
              <p className="text-4xl font-semibold text-cyan-200">70%</p>
              <p className="mt-2 text-sm text-slate-200">Returned directly to users through rebates and pricing improvements.</p>
            </div>
            <div className="panel-muted rounded-2xl p-5">
              <p className="text-4xl font-semibold text-sky-200">20%</p>
              <p className="mt-2 text-sm text-slate-200">Validator rewards for reliable private ordering and settlement participation.</p>
            </div>
            <div className="panel-muted rounded-2xl p-5">
              <p className="text-4xl font-semibold text-amber-200">10%</p>
              <p className="mt-2 text-sm text-slate-200">Protocol treasury allocation for R&D, security, and ecosystem growth.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
