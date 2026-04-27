export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold">
            <span className="gradient-text">Eliminate MEV.</span>
            <br />
            <span className="text-white">Recover Value for Users.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
            Threshold encryption + Byzantine consensus for private, cross-chain intent settlement.
            <br />
            <span className="text-blue-400">$673M MEV extracted last year.</span> We recover 70% directly to users.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center pt-8">
          <button className="bg-gradient-to-r from-blue-500 to-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl glow-hover smooth-transition">
            Read Whitepaper
          </button>
          <button className="border border-blue-400 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-500/10 smooth-transition">
            View Testnet
          </button>
        </div>

        <div className="pt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-400">353+</div>
            <div className="text-slate-400">Tests Passing</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-purple-400">0</div>
            <div className="text-slate-400">Warnings</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-pink-400">3</div>
            <div className="text-slate-400">Phase Delivery</div>
          </div>
        </div>

        <div className="pt-20 opacity-50">
          <p className="text-slate-400 mb-4">Backed by cutting-edge cryptography</p>
          <div className="flex justify-center space-x-6 text-sm">
            <span>BLS12-381</span>
            <span>•</span>
            <span>Halo2 ZK</span>
            <span>•</span>
            <span>PBFT Consensus</span>
            <span>•</span>
            <span>DKG</span>
          </div>
        </div>
      </div>
    </section>
  );
}
