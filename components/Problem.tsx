export default function Problem() {
  return (
    <section id="problem" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">The Problem</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          MEV (Maximal Extractable Value) is systematically extracted from users through front-running, sandwich attacks, and validator collusion.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-800/30 rounded-lg p-8 space-y-4">
            <div className="text-4xl">📊</div>
            <h3 className="text-xl font-bold">$673M Extracted Last Year</h3>
            <p className="text-slate-300">
              Flashbots reported $673M MEV extracted in 2023 alone. Users lose billions to front-runners and validators.
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-800/30 rounded-lg p-8 space-y-4">
            <div className="text-4xl">🔗</div>
            <h3 className="text-xl font-bold">No Cross-Chain Privacy</h3>
            <p className="text-slate-300">
              Intent routing across chains exposes transaction intent to all validators and watchers globally.
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-800/30 rounded-lg p-8 space-y-4">
            <div className="text-4xl">⚡</div>
            <h3 className="text-xl font-bold">Orderbook Fragmentation</h3>
            <p className="text-slate-300">
              Solvers compete inefficiently across DEXs. Users face slippage 15-25% above fair market price.
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-500/10 to-red-600/5 border border-red-800/30 rounded-lg p-8 space-y-4">
            <div className="text-4xl">🚫</div>
            <h3 className="text-xl font-bold">No User Control</h3>
            <p className="text-slate-300">
              Users cannot choose fair execution. Protocols capture MEV; validators compete for rent-seeking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
