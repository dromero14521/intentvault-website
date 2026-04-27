export default function CTA() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-900/30 to-slate-950">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to Eliminate MEV?
          </h2>
          <p className="text-xl text-slate-300">
            Join validators, solvers, and protocols building the future of fair DeFi.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl glow-hover smooth-transition">
            Schedule Demo
          </button>
          <button className="border border-blue-400 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-500/10 smooth-transition">
            View Testnet
          </button>
          <button className="border border-slate-600 px-8 py-4 rounded-lg font-semibold text-lg hover:border-slate-400 smooth-transition">
            Read Whitepaper
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-12 text-left">
          <div className="space-y-3">
            <h4 className="font-bold text-lg">For Validators</h4>
            <p className="text-slate-400">Stake 32 VAULT for 20% APY. Participate in MEV recovery consensus.</p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-lg">For Protocols</h4>
            <p className="text-slate-400">White-label MEV elimination. 30% protocol fee on recovered MEV.</p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-lg">For Investors</h4>
            <p className="text-slate-400">Seed round open. $3-5M raise. 20% token bonus for early investors.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
