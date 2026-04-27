export default function Tokenomics() {
  const allocation = [
    { label: 'Community (Validators, LP, Users)', percentage: 30, color: 'from-blue-500 to-blue-600' },
    { label: 'Team (5-year vesting)', percentage: 20, color: 'from-purple-500 to-purple-600' },
    { label: 'Investors', percentage: 25, color: 'from-pink-500 to-pink-600' },
    { label: 'Development Fund', percentage: 15, color: 'from-green-500 to-green-600' },
    { label: 'Liquidity Providers', percentage: 10, color: 'from-yellow-500 to-yellow-600' },
  ];

  return (
    <section id="tokenomics" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Token Economics</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          VAULT token powers consensus, governance, and MEV redistribution.
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Allocation Chart */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Token Allocation (100M VAULT)</h3>

            <div className="space-y-4">
              {allocation.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-300">{item.label}</span>
                    <span className="font-bold text-white">{item.percentage}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3">
                    <div
                      className={`bg-gradient-to-r ${item.color} h-3 rounded-full`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Staking Economics */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Validator Staking</h3>

            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-4">
              <div className="border-b border-slate-700 pb-4">
                <p className="text-slate-400 text-sm mb-2">Minimum Stake</p>
                <p className="text-3xl font-bold">32 VAULT</p>
              </div>

              <div className="border-b border-slate-700 pb-4">
                <p className="text-slate-400 text-sm mb-2">Annual Yield</p>
                <p className="text-3xl font-bold text-green-400">20% APY</p>
                <p className="text-slate-400 text-xs mt-1">Paid in recovered MEV + protocol fees</p>
              </div>

              <div className="border-b border-slate-700 pb-4">
                <p className="text-slate-400 text-sm mb-2">Governance</p>
                <p className="text-slate-200">Vote weight proportional to stake</p>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-2">Slashing</p>
                <div className="space-y-1 text-sm">
                  <p className="text-slate-300">• <span className="text-yellow-400 font-bold">2%</span> for MEV leakage</p>
                  <p className="text-slate-300">• <span className="text-red-400 font-bold">10%</span> for failed execution</p>
                  <p className="text-slate-300">• <span className="text-red-600 font-bold">100%</span> for Byzantine behavior</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MEV Distribution */}
        <div className="mt-16 bg-gradient-to-r from-green-500/10 to-emerald-600/10 border border-green-800/30 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-6">MEV Redistribution</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <p className="text-4xl font-bold text-green-400">70%</p>
              <p className="text-slate-300">Returned to users</p>
              <p className="text-sm text-slate-400">Through reduced slippage & refunds</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-blue-400">20%</p>
              <p className="text-slate-300">Validator rewards</p>
              <p className="text-sm text-slate-400">For consensus participation</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold text-purple-400">10%</p>
              <p className="text-slate-300">Development fund</p>
              <p className="text-sm text-slate-400">Protocol R&D & maintenance</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-800/30 rounded-lg p-6 space-y-3">
            <h4 className="text-xl font-bold">Seed Round (Now)</h4>
            <p className="text-slate-300 text-sm">
              $3-5M funding round. Seed investors get 20% token bonus + founding validator status.
            </p>
            <div className="text-sm">
              <p className="text-slate-400">Price: <span className="font-bold text-white">$0.30/VAULT</span></p>
              <p className="text-slate-400">Vesting: <span className="font-bold text-white">6-month cliff, 2-year linear</span></p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-800/30 rounded-lg p-6 space-y-3">
            <h4 className="text-xl font-bold">Token Launch (Q3 2026)</h4>
            <p className="text-slate-300 text-sm">
              Public launch with validator staking + governance. Total supply: 100M VAULT.
            </p>
            <div className="text-sm">
              <p className="text-slate-400">Public price: <span className="font-bold text-white">$0.50/VAULT</span></p>
              <p className="text-slate-400">Staking live: <span className="font-bold text-white">Day 1 launch</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
