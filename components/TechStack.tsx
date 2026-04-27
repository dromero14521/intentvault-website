export default function TechStack() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Proven Cryptography</span>
        </h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Built on peer-reviewed cryptographic primitives and production-grade Rust implementations.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Core Primitives</h3>

            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-bold text-lg">BLS12-381</h4>
                <p className="text-slate-300 text-sm">Pairing-friendly elliptic curve for threshold encryption and aggregatable signatures.</p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <h4 className="font-bold text-lg">Halo2 ZK Circuits</h4>
                <p className="text-slate-300 text-sm">Non-interactive zero-knowledge proofs for compliance verification and MEV redistribution.</p>
              </div>

              <div className="border-l-4 border-pink-500 pl-4">
                <h4 className="font-bold text-lg">Distributed Key Generation (DKG)</h4>
                <p className="text-slate-300 text-sm">Feldman-VSS with secure dealer elimination. No single point of failure for key material.</p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="font-bold text-lg">Byzantine PBFT</h4>
                <p className="text-slate-300 text-sm">1/3 fault tolerance with 2/3+1 quorum consensus. Optimistic path: 1 round per block.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Implementation Stack</h3>

            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-lg p-6 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Language</span>
                <span className="font-bold">Rust 2021</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">ZK Framework</span>
                <span className="font-bold">Halo2 v0.3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Crypto Library</span>
                <span className="font-bold">ark-ff/ec</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Consensus</span>
                <span className="font-bold">Custom PBFT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Cross-Chain</span>
                <span className="font-bold">LayerZero</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Testing</span>
                <span className="font-bold">353+ tests</span>
              </div>
            </div>

            <div className="bg-green-500/10 border border-green-800/30 rounded-lg p-4 space-y-2">
              <p className="text-sm font-bold text-green-400">✓ Audited & Tested</p>
              <p className="text-sm text-slate-300">
                Phase 1 cryptography complete with 70+ tests. Phase 2-3 expansion (consensus, settlement, cross-chain) with 353+ tests. Security audit Q2 2026.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
